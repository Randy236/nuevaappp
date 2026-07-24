"use server";

import { redirect } from "next/navigation";
import {
  createAdminSessionToken,
  loginAdmin,
  setAdminSessionCookie,
} from "@/lib/auth";

export async function adminLoginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  const session = await loginAdmin(username, password);
  if (!session) {
    redirect(
      `/admin/login?error=1&next=${encodeURIComponent(next.startsWith("/") ? next : "/admin")}`,
    );
  }

  const token = await createAdminSessionToken(session);
  await setAdminSessionCookie(token);
  redirect(next.startsWith("/") ? next : "/admin");
}
