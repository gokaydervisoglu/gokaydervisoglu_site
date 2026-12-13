import { createHmac, timingSafeEqual } from "crypto";

// The cookie holds an HMAC derived from the page password, so it cannot be forged
// without knowing the password, and changing the password signs everyone out.
export function expectedAuthToken(): string | null {
  const password = process.env.PAGE_ACCESS_PASSWORD;
  if (!password) return null;
  return createHmac("sha256", password).update("page-access-v1").digest("hex");
}

// Constant-time string comparison to avoid leaking secrets via timing.
export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}
