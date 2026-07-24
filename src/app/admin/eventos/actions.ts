"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { eventSchema } from "@/lib/validations";

export async function createEventAction(formData: FormData) {
  await requireAdmin();
  const parsed = eventSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    eventDate: String(formData.get("eventDate") ?? ""),
    status: String(formData.get("status") ?? "activo"),
    imageUrl: "",
  });
  if (!parsed.success) return;

  await prisma.event.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      eventDate: new Date(parsed.data.eventDate),
      status: parsed.data.status,
      imageUrl: null,
    },
  });
  revalidatePath("/admin/eventos");
  revalidatePath("/eventos");
}

export async function toggleEventAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["activo", "inactivo"].includes(status)) return;
  await prisma.event.update({ where: { id }, data: { status } });
  revalidatePath("/admin/eventos");
  revalidatePath("/eventos");
}

export async function deleteEventAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.event.delete({ where: { id } });
  revalidatePath("/admin/eventos");
  revalidatePath("/eventos");
}
