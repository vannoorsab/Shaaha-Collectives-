import { createMiddleware } from "@tanstack/react-start";
import { verifyJWT } from "./jwt";

/**
 * Server-side middleware that requires a valid JWT token in cookies.
 * Throws a 401 response if authentication fails.
 */
export const secureAuthMiddleware = createMiddleware().server(async ({ next, request }) => {
  const cookieHeader = request.headers.get("Cookie") || "";
  const match = cookieHeader.match(/shaaha_auth_token=([^;]+)/);
  const token = match ? match[1] : null;

  if (!token) {
    throw new Response(
      JSON.stringify({ success: false, message: "Unauthorized. Access token is missing." }),
      {
        status: 401,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    throw new Response(
      JSON.stringify({ success: false, message: "Unauthorized. Access token is invalid or expired." }),
      {
        status: 401,
        headers: { "Content-Type": "application/json" }
      }
    );
  }

  return await next({
    context: {
      auth: payload
    }
  });
});
