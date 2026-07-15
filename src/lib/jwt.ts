const JWT_SECRET = process.env.JWT_SECRET || "shaaha-collectives-fallback-jwt-secret-key-1428";

/**
 * Base64Url Encode
 */
function base64UrlEncode(str: string): string {
  return btoa(str)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

/**
 * Base64Url Decode
 */
function base64UrlDecode(str: string): string {
  let main = str.replace(/-/g, "+").replace(/_/g, "/");
  while (main.length % 4) {
    main += "=";
  }
  return atob(main);
}

/**
 * Generates a secure JWT token for a given user payload.
 */
export async function generateJWT(payload: any, expiresInSeconds = 2592000): Promise<string> {
  const header = { alg: "HS256", typ: "JWT" };
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const fullPayload = { ...payload, exp };

  const base64UrlHeader = base64UrlEncode(JSON.stringify(header));
  const base64UrlPayload = base64UrlEncode(JSON.stringify(fullPayload));

  const encoder = new TextEncoder();
  const keyData = encoder.encode(JWT_SECRET);
  const data = encoder.encode(`${base64UrlHeader}.${base64UrlPayload}`);

  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", key, data);
  const signatureArray = Array.from(new Uint8Array(signature));
  
  // Convert signature byte array to base64
  let binary = "";
  for (let i = 0; i < signatureArray.length; i++) {
    binary += String.fromCharCode(signatureArray[i]);
  }
  const base64UrlSignature = base64UrlEncode(binary);

  return `${base64UrlHeader}.${base64UrlPayload}.${base64UrlSignature}`;
}

/**
 * Verifies a JWT token and returns the decoded payload if valid.
 */
export async function verifyJWT(token: string): Promise<any | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;

    const encoder = new TextEncoder();
    const keyData = encoder.encode(JWT_SECRET);
    const data = encoder.encode(`${header}.${payload}`);

    const key = await crypto.subtle.importKey(
      "raw",
      keyData,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    // Decode signature
    const sigStr = base64UrlDecode(signature);
    const sigBytes = new Uint8Array(sigStr.length);
    for (let i = 0; i < sigStr.length; i++) {
      sigBytes[i] = sigStr.charCodeAt(i);
    }

    const isValid = await crypto.subtle.verify("HMAC", key, sigBytes, data);
    if (!isValid) return null;

    const payloadStr = base64UrlDecode(payload);
    const decoded = JSON.parse(payloadStr);

    if (decoded.exp && Math.floor(Date.now() / 1000) >= decoded.exp) {
      return null; // Expired
    }

    return decoded;
  } catch (err) {
    console.error("JWT verification failed:", err);
    return null;
  }
}

/**
 * Computes a secure SHA-256 hash of a 4-digit PIN using standard Web Crypto.
 */
export async function hashPin(pin: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(pin);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
