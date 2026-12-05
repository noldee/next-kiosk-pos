import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_SESSION_COOKIE = "quiosco_admin_session";
export const ADMIN_SESSION_DURATION_SECONDS = 8 * 60 * 60;

function getSessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be set to a random value of at least 32 bytes.",
    );
  }
  return secret;
}

export function getAdminUsername() {
  const username = process.env.ADMIN_USERNAME;
  if (username) {
    return username;
  }

  if (process.env.NODE_ENV !== "production") {
    return "admin";
  }

  throw new Error("ADMIN_USERNAME must be configured in production.");
}

export function getAdminPassword() {
  const password = process.env.ADMIN_PASSWORD;
  if (password) {
    if (process.env.NODE_ENV === "production" && password.length < 12) {
      throw new Error(
        "ADMIN_PASSWORD must be at least 12 characters in production.",
      );
    }
    return password;
  }

  if (process.env.NODE_ENV !== "production") {
    return "admin";
  }

  throw new Error("ADMIN_PASSWORD must be configured in production.");
}

export function createAdminSessionToken(expiresAt: number) {
  const payload = String(expiresAt);
  const signature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${signature}`;
}

function isValidAdminSession(token: string | undefined) {
  if (!token) {
    return false;
  }

  const [expiresAt, signature, extra] = token.split(".");
  if (
    extra !== undefined ||
    !/^\d+$/.test(expiresAt ?? "") ||
    !/^[A-Za-z0-9_-]+$/.test(signature ?? "")
  ) {
    return false;
  }

  const expectedSignature = createHmac("sha256", getSessionSecret())
    .update(expiresAt)
    .digest();
  const providedSignature = Buffer.from(signature, "base64url");
  if (
    providedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(providedSignature, expectedSignature)
  ) {
    return false;
  }

  const expiration = Number(expiresAt);
  return Number.isSafeInteger(expiration) && expiration > Date.now();
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return isValidAdminSession(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value,
  );
}

export async function requireAdmin() {
  if (!(await isAdminAuthenticated())) {
    redirect("/login");
  }
}
