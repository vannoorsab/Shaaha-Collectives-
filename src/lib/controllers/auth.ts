import { msg91Service } from "../services/msg91";
import { userService } from "../services/user";
import { generateJWT } from "../jwt";

export const authController = {
  /**
   * Triggers the sending of the OTP.
   * Enforces 30s cooldown and 5 requests/hour rate limit.
   */
  async sendOtp(phone: string): Promise<{ success: boolean; message: string }> {
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      return { success: false, message: "Invalid phone number. Must be exactly 10 digits." };
    }

    const now = new Date();
    const nowIso = now.toISOString();

    // Check rate limit and cooldown in database
    const otpRequest = await userService.getOtpRequests(cleanPhone);

    if (otpRequest) {
      const lastSentTime = new Date(otpRequest.last_sent);
      const secondsSinceLast = Math.floor((now.getTime() - lastSentTime.getTime()) / 1000);

      // 1. Enforce Cooldown (30 seconds)
      if (secondsSinceLast < 30) {
        return {
          success: false,
          message: `Please wait ${30 - secondsSinceLast} seconds before requesting another OTP.`
        };
      }

      // 2. Enforce Hourly Rate Limit (5 requests/hour)
      const hourStartTime = new Date(otpRequest.hour_start);
      const hoursSinceStart = (now.getTime() - hourStartTime.getTime()) / (1000 * 60 * 60);

      let newCount = otpRequest.request_count;
      let newHourStart = otpRequest.hour_start;

      if (hoursSinceStart >= 1) {
        // Reset the hourly window
        newCount = 1;
        newHourStart = nowIso;
      } else {
        if (otpRequest.request_count >= 5) {
          const minutesRemaining = Math.ceil(60 - (hoursSinceStart * 60));
          return {
            success: false,
            message: `Maximum OTP requests exceeded. Please try again in ${minutesRemaining} minutes.`
          };
        }
        newCount += 1;
      }

      // Send the OTP
      const msgResult = await msg91Service.sendOtp(cleanPhone);
      if (!msgResult.success) {
        return { success: false, message: msgResult.message };
      }

      // Update rate limits in DB
      await userService.saveOtpRequest(cleanPhone, {
        last_sent: nowIso,
        request_count: newCount,
        hour_start: newHourStart,
        mock_otp: msgResult.mockOtp
      });

      return { success: true, message: msgResult.message };
    } else {
      // First time requesting OTP
      const msgResult = await msg91Service.sendOtp(cleanPhone);
      if (!msgResult.success) {
        return { success: false, message: msgResult.message };
      }

      // Save initial requests tracker in DB
      await userService.saveOtpRequest(cleanPhone, {
        last_sent: nowIso,
        request_count: 1,
        hour_start: nowIso,
        mock_otp: msgResult.mockOtp
      });

      return { success: true, message: msgResult.message };
    }
  },

  /**
   * Verifies the OTP and initiates log in / sign up.
   */
  async verifyOtp(phone: string, otp: string): Promise<{ success: boolean; message: string; token?: string; user?: any }> {
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      return { success: false, message: "Invalid phone number." };
    }
    if (!otp || otp.length < 4) {
      return { success: false, message: "Invalid OTP format." };
    }

    // Retrieve active OTP requests data to get mock otp fallback if active
    const otpRequest = await userService.getOtpRequests(cleanPhone);
    const expectedMockOtp = otpRequest ? otpRequest.mock_otp : null;

    // Verify OTP code
    const verifyResult = await msg91Service.verifyOtp(cleanPhone, otp, expectedMockOtp);
    if (!verifyResult.success) {
      return { success: false, message: verifyResult.message };
    }

    // Check if user exists in the database
    let profile = await userService.findByPhone(cleanPhone);

    if (!profile) {
      // Create user
      profile = await userService.createUser(cleanPhone);
      if (!profile) {
        return { success: false, message: "Failed to create user profile. Please try again." };
      }
    } else {
      // Update last login
      await userService.updateLastLogin(profile.id);
    }

    // Generate JWT token
    const token = await generateJWT({
      userId: profile.id,
      phone: profile.phone
    });

    // Clear mock_otp from DB on successful verification to prevent replay
    if (otpRequest) {
      await userService.saveOtpRequest(cleanPhone, {
        ...otpRequest,
        mock_otp: undefined
      });
    }

    return {
      success: true,
      message: "Authentication successful.",
      token,
      user: {
        id: profile.id,
        phone: profile.phone,
        fullName: profile.full_name,
        createdAt: profile.created_at,
        lastLogin: new Date().toISOString()
      }
    };
  }
};
