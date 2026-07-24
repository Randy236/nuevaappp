"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { POINTS_PER_VISIT } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export async function registerVisitAction(formData: FormData) {
  await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  const activity = String(formData.get("activity") ?? "Zona trampolines").trim();
  const points = Number(formData.get("points") ?? POINTS_PER_VISIT) || POINTS_PER_VISIT;

  if (!userId || !activity) return;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;

  await prisma.visit.create({
    data: { userId, activity, points, visitDate: new Date() },
  });

  revalidatePath("/admin/clientes");
}
