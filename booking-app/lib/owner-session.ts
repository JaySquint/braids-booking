import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// One owner, one password, kept in the OWNER_PASSWORD environment variable.
// After sign-in the browser holds a cookie made from the password. The
// password itself can't be read back out of the cookie.

const COOKIE = "owner_session";

function sessionToken(password: string): string {
  return createHmac("sha256", password).update("owner-session").digest("hex");
}

// Compares in constant time, so response speed doesn't leak a partial match.
function matches(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function isOwner(): Promise<boolean> {
  const password = process.env.OWNER_PASSWORD;
  const cookie = (await cookies()).get(COOKIE)?.value;
  if (!password || !cookie) return false;
  return matches(cookie, sessionToken(password));
}

export async function startOwnerSession(attempt: string): Promise<boolean> {
  const password = process.env.OWNER_PASSWORD;
  if (!password) return false;
  if (!matches(sessionToken(attempt), sessionToken(password))) return false;

  (await cookies()).set(COOKIE, sessionToken(password), {
    httpOnly: true, // page scripts can't read it
    secure: process.env.NODE_ENV === "production", // HTTPS only once live
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // one week
  });
  return true;
}

export async function endOwnerSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}
