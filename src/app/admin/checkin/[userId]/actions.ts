"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { POINTS_PER_VISIT } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export async function registerCheckInVisit(formData: FormData) {
  try {
    await requireAdmin();
  } catch {
    redirect("/admin/login");
  }

  const userId = String(formData.get("userId") ?? "");
  const activity = String(formData.get("activity") ?? "Zona trampolines").trim();
  const pointsRaw = String(formData.get("points") ?? POINTS_PER_VISIT);
  const points = Number(pointsRaw) || POINTS_PER_VISIT;

  if (!userId || !activity) {
    redirect(`/admin/checkin/${userId}?error=1`);
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    redirect("/admin/clientes?error=notfound");
  }

  await prisma.visit.create({
    data: {
      userId,
      activity,
      points,
      visitDate: new Date(),
    },
  });

  redirect(`/admin/checkin/${userId}?ok=1`);
}
