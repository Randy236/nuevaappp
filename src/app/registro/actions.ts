"use server";

import { redirect } from "next/navigation";
import {
  createUserSessionToken,
  hashPassword,
  setUserSessionCookie,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { userRegisterSchema } from "@/lib/validations";

export async function registerUser(formData: FormData) {
  const raw = {
    firstName: String(formData.get("firstName") ?? ""),
    lastName: String(formData.get("lastName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    childName: String(formData.get("childName") ?? ""),
    childBirthday: String(formData.get("childBirthday") ?? ""),
  };

  const parsed = userRegisterSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(`/registro?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Datos inválidos")}`);
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    redirect("/registro?error=" + encodeURIComponent("Ya existe una cuenta con ese correo"));
  }

  try {
    const passwordHash = await hashPassword(parsed.data.password);
    const user = await prisma.user.create({
      data: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        phone: parsed.data.phone,
        email,
        passwordHash,
        ...(parsed.data.childBirthday
          ? {
              children: {
                create: {
                  name: parsed.data.childName || parsed.data.firstName,
                  birthday: new Date(parsed.data.childBirthday),
                },
              },
            }
          : {}),
      },
    });

    const token = await createUserSessionToken({
      userId: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });
    await setUserSessionCookie(token);
  } catch (error) {
    console.error("registerUser", error);
    redirect("/registro?error=" + encodeURIComponent("No se pudo crear la cuenta"));
  }

  redirect("/mi-cuenta");
}
