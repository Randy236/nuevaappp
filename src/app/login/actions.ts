"use server";

import { redirect } from "next/navigation";
import {
  createUserSessionToken,
  loginUser,
  setUserSessionCookie,
} from "@/lib/auth";

export async function userLoginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const session = await loginUser(email, password);
  if (!session) {
    redirect("/login?error=1");
  }

  const token = await createUserSessionToken(session);
  await setUserSessionCookie(token);
  redirect("/mi-cuenta");
}
