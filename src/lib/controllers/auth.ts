import { userService } from "../services/user";
import { generateJWT, hashPin } from "../jwt";

export const authController = {
  /**
   * Handles user authentication using Phone and PIN.
   * If the user doesn't exist, it registers them with the entered PIN.
   * If the user exists, it verifies that the PIN matches.
   */
  async loginWithPin(phone: string, pin: string): Promise<{ success: boolean; message: string; token?: string; user?: any }> {
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      return { success: false, message: "Invalid phone number. Must be exactly 10 digits." };
    }
    if (!pin || pin.length !== 4 || /\D/.test(pin)) {
      return { success: false, message: "Invalid PIN. Must be a 4-digit numeric code." };
    }

    try {
      const pinHash = await hashPin(pin);
      let profile = await userService.findByPhone(cleanPhone);

      if (!profile) {
        // Register a new user
        profile = await userService.createUser(cleanPhone, pinHash);
        if (!profile) {
          return { success: false, message: "Failed to create user profile. Please try again." };
        }

        // Generate JWT token
        const token = await generateJWT({
          userId: profile.id,
          phone: profile.phone
        });

        return {
          success: true,
          message: "Registration successful! Your secure PIN has been registered.",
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

      // If user profile has no secure PIN set (legacy profile fallback), register this one as their new PIN
      if (!profile.secure_pin) {
        await userService.registerPinIfMissing(profile.id, pinHash);
        profile.secure_pin = pinHash;
      }

      // Check PIN matches
      if (profile.secure_pin !== pinHash) {
        return { success: false, message: "Incorrect PIN for this mobile number." };
      }

      // Update last login
      await userService.updateLastLogin(profile.id);

      // Generate JWT token
      const token = await generateJWT({
        userId: profile.id,
        phone: profile.phone
      });

      return {
        success: true,
        message: "Login successful.",
        token,
        user: {
          id: profile.id,
          phone: profile.phone,
          fullName: profile.full_name,
          createdAt: profile.created_at,
          lastLogin: new Date().toISOString()
        }
      };
    } catch (err: any) {
      console.error("loginWithPin controller error:", err);
      return { success: false, message: err.message || "Authentication error." };
    }
  }
};
