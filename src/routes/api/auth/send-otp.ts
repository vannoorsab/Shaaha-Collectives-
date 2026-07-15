import { createFileRoute } from "@tanstack/react-router";
import { authController } from "../../../lib/controllers/auth";

export const Route = createFileRoute("/api/auth/send-otp")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();
          const { phone } = body;

          if (!phone) {
            return new Response(
              JSON.stringify({ success: false, message: "Phone number is required." }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" }
              }
            );
          }

          const result = await authController.sendOtp(phone);

          return new Response(JSON.stringify(result), {
            status: result.success ? 200 : 400,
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
