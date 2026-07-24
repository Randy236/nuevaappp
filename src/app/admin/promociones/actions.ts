"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { promotionSchema } from "@/lib/validations";

export async function createPromotionAction(formData: FormData) {
  await requireAdmin();
  const target = String(formData.get("target") ?? "registrados");
  const userIdRaw = String(formData.get("userId") ?? "");
  const parsed = promotionSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    startDate: String(formData.get("startDate") ?? ""),
    endDate: String(formData.get("endDate") ?? ""),
    target,
    userId: target === "personal" ? userIdRaw : null,
    status: "activo",
  });
  if (!parsed.success) return;
  if (parsed.data.target === "personal" && !parsed.data.userId) return;

  await prisma.promotion.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      startDate: new Date(parsed.data.startDate),
      endDate: new Date(parsed.data.endDate),
      target: parsed.data.target,
      userId: parsed.data.target === "personal" ? parsed.data.userId : null,
      status: "activo",
    },
  });
  revalidatePath("/admin/promociones");
  revalidatePath("/mi-cuenta/promociones");
}

export async function togglePromotionAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["activo", "inactivo"].includes(status)) return;
  await prisma.promotion.update({ where: { id }, data: { status } });
  revalidatePath("/admin/promociones");
  revalidatePath("/mi-cuenta/promociones");
}

export async function deletePromotionAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.promotion.delete({ where: { id } });
  revalidatePath("/admin/promociones");
  revalidatePath("/mi-cuenta/promociones");
}
