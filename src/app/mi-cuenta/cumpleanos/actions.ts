"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { childSchema } from "@/lib/validations";

export async function addBirthdayAction(formData: FormData) {
  let userId = "";
  try {
    const session = await requireUser();
    userId = session.userId;
  } catch {
    redirect("/login");
  }

  const parsed = childSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    birthday: String(formData.get("birthday") ?? ""),
  });

  if (!parsed.success) {
    redirect(
      `/mi-cuenta/cumpleanos?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Datos inválidos")}`,
    );
  }

  await prisma.child.create({
    data: {
      userId,
      name: parsed.data.name,
      birthday: new Date(parsed.data.birthday),
    },
  });

  redirect("/mi-cuenta/cumpleanos?ok=1");
}

export async function removeBirthdayAction(formData: FormData) {
  let userId = "";
  try {
    const session = await requireUser();
    userId = session.userId;
  } catch {
    redirect("/login");
  }

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/mi-cuenta/cumpleanos");

  await prisma.child.deleteMany({
    where: { id, userId },
  });

  redirect("/mi-cuenta/cumpleanos");
}
