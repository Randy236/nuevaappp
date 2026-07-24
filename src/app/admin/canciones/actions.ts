"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function markSongPlayed(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.songRequest.update({
    where: { id },
    data: { status: "reproducida" },
  });
  revalidatePath("/admin/canciones");
}

export async function markSongDeleted(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.songRequest.update({
    where: { id },
    data: { status: "eliminada" },
  });
  revalidatePath("/admin/canciones");
}

/** Borra del todo las canciones reproducidas (y las ya marcadas eliminadas). */
export async function clearPlayedSongs() {
  await requireAdmin();
  await prisma.songRequest.deleteMany({
    where: {
      status: { in: ["reproducida", "eliminada"] },
    },
  });
  revalidatePath("/admin/canciones");
}
