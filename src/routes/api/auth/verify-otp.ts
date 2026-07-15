import { createFileRoute } from "@tanstack/react-router";
import { authController } from "../../../lib/controllers/auth";

export const Route = createFileRoute("/api/auth/verify-otp")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { phone, otp } = body;

          if (!phone || !otp) {
            return new Response(
              JSON.stringify({ success: false, message: "Phone and OTP are required." }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" }
              }
            );
          }

          const result = await authController.verifyOtp(phone, otp);

          if (result.success && result.token) {
            const maxAge = 60 * 60 * 24 * 30; // 30 days
            const cookieStr = `shaaha_auth_token=${result.token}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

            return new Response(JSON.stringify(result), {
              status: 200,
              headers: {
                "Content-Type": "application/json",
                "Set-Cookie": cookieStr
              }
            });
          }

          return new Response(JSON.stringify(result), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        } catch (err: any) {
          return new Response(
            JSON.stringify({ success: false, message: err.message || "Internal server error" }),
            {
              status: 500,
              headers: { "Content-Type": "application/json" }
            }
          );
        }
      }
    }
  }
});
