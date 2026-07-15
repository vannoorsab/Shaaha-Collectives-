const MSG91_AUTH_KEY = process.env.MSG91_AUTH_KEY || "";
const MSG91_TEMPLATE_ID = process.env.MSG91_TEMPLATE_ID || "";
const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * Service to handle communication with MSG91 APIs.
 */
export const msg91Service = {
  /**
   * Sends an OTP to the specified phone number.
   * Format of mobile: 91XXXXXXXXXX (country code followed by 10 digits)
   */
  async sendOtp(phone: string): Promise<{ success: boolean; message: string; mockOtp?: string }> {
    const cleanPhone = phone.replace(/\D/g, "");
    // Ensure it starts with 91 for India if it's 10 digits, or standard format
    const formattedMobile = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    // Check if we should run in mock mode (missing credentials or development default)
    if (!MSG91_AUTH_KEY || !MSG91_TEMPLATE_ID || MSG91_AUTH_KEY.startsWith("your_") || NODE_ENV === "development") {
      const mockOtp = Math.floor(1000 + Math.random() * 9000).toString();
      console.log(`[MSG91 MOCK MODE] Send OTP to +${formattedMobile}. Code is: ${mockOtp}`);
      return {
        success: true,
        message: `(Mock) OTP code sent successfully: ${mockOtp}`,
        mockOtp
      };
    }

    try {
      const url = `https://control.msg91.com/api/v5/otp?template_id=${MSG91_TEMPLATE_ID}&mobile=${formattedMobile}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "authkey": MSG91_AUTH_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({}) // empty body as template vars aren't customized
      });

      const data = await res.json();
      if (res.ok && (data.type === "success" || data.success === true)) {
        return { success: true, message: "OTP sent successfully via MSG91." };
      }

      console.error("MSG91 API error response:", data);
      return { 
        success: false, 
        message: data.message || "Failed to send OTP from MSG91 API." 
      };
    } catch (err: any) {
      console.error("MSG91 sendOtp request failed:", err);
      return { 
        success: false, 
        message: err.message || "Failed to make request to MSG91 API." 
      };
    }
  },

  /**
   * Verifies the OTP code for the specified phone number.
   */
  async verifyOtp(phone: string, otp: string, expectedMockOtp?: string | null): Promise<{ success: boolean; message: string }> {
    const cleanPhone = phone.replace(/\D/g, "");
    const formattedMobile = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    // Check if we should verify in mock mode
    if (!MSG91_AUTH_KEY || !MSG91_TEMPLATE_ID || MSG91_AUTH_KEY.startsWith("your_") || NODE_ENV === "development") {
      if (expectedMockOtp && otp === expectedMockOtp) {
        return { success: true, message: "OTP verified successfully (Mock Mode)." };
      }
      return { success: false, message: "Invalid OTP code (Mock Mode)." };
    }

    try {
      const url = `https://control.msg91.com/api/v5/otp/verify?otp=${otp}&mobile=${formattedMobile}`;
      const res = await fetch(url, {
        method: "GET",
        headers: {
          "authkey": MSG91_AUTH_KEY
        }
      });

      const data = await res.json();
      if (res.ok && (data.type === "success" || data.success === true || data.message === "OTP verified successfully")) {
        return { success: true, message: "OTP verified successfully." };
      }

      console.error("MSG91 Verification error response:", data);
      return { 
        success: false, 
        message: data.message || "Invalid or expired OTP." 
      };
    } catch (err: any) {
      console.error("MSG91 verifyOtp request failed:", err);
      return { 
        success: false, 
        message: err.message || "Failed to verify OTP with MSG91 API." 
      };
    }
  }
};
