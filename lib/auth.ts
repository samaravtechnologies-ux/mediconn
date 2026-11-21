import crypto from "crypto";

export const SESSION_COOKIE_NAME = "medicon_admin_session";

const DEFAULT_ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin@medicon";
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "medicon@2026!!";
const SESSION_SECRET = process.env.SESSION_SECRET || "medicon-secure-session-key-2026-default";

/**
 * Validates provided credentials against environment configuration
 */
export function verifyAdminCredentials(username: string, password: string):boolean {
  if (!username || !password) return false;

  const validUsername = process.env.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME;
  const validPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;

  const isUserValid = username.trim().toLowerCase() === validUsername.trim().toLowerCase();
  const isPassValid = password.trim() === validPassword.trim();

  return isUserValid && isPassValid;
}

/**
 * Creates a signed HMAC session token
 */
export function createSessionToken(username: string): string {
  const payload = JSON.stringify({
    username,
    role: "superadmin",
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days validity
  });

  const base64Payload = Buffer.from(payload).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(base64Payload)
    .digest("base64url");

  return `${base64Payload}.${signature}`;
}

/**
 * Verifies the signed session token
 */
export function verifySessionToken(token: string): { valid: boolean; username?: string } {
  if (!token || !token.includes(".")) return { valid: false };

  const [base64Payload, signature] = token.split(".");
  if (!base64Payload || !signature) return { valid: false };

  const expectedSignature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(base64Payload)
    .digest("base64url");

  // Constant-time comparison to prevent timing attacks
  const isSigValid = crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );

  if (!isSigValid) return { valid: false };

  try {
    const payload = JSON.parse(Buffer.from(base64Payload, "base64url").toString("utf8"));
    if (Date.now() > payload.exp) {
      return { valid: false }; // Expired
    }
    return { valid: true, username: payload.username };
  } catch {
    return { valid: false };
  }
}
