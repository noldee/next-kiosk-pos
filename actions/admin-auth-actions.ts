"use server";

import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_DURATION_SECONDS,
  createAdminSessionToken,
  getAdminPassword,
  getAdminUsername,
} from "@/src/lib/admin-auth";
import { AdminLoginSchema } from "@/src/schema";
import { AdminLoginState } from "@/src/types";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAdmin(
  _previousState: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const result = AdminLoginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return { error: result.error.issues[0]?.message ?? "Contraseña no válida." };
  }

  const configuredUsername = getAdminUsername();
  const configuredPassword = getAdminPassword();
  const providedDigest = createHash("sha256")
    .update(result.data.password)
    .digest();
  const configuredDigest = createHash("sha256")
    .update(configuredPassword)
    .digest();

  if (
    result.data.username !== configuredUsername ||
    !timingSafeEqual(providedDigest, configuredDigest)
  ) {
    return { error: "El usuario o la contraseña son incorrectos." };
  }

  const cookieStore = await cookies();
  const expiresAt =
    Date.now() + ADMIN_SESSION_DURATION_SECONDS * 1000;
  cookieStore.set(
    ADMIN_SESSION_COOKIE,
    createAdminSessionToken(expiresAt),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ADMIN_SESSION_DURATION_SECONDS,
    },
  );

  redirect("/admin/orders");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/login");
}
