"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validations";

export async function submitReview(formData: FormData) {
  const raw = {
    clientName: String(formData.get("clientName") ?? ""),
    attention: Number(formData.get("attention") ?? 0),
    cleanliness: Number(formData.get("cleanliness") ?? 0),
    games: Number(formData.get("games") ?? 0),
    organization: Number(formData.get("organization") ?? 0),
    comment: String(formData.get("comment") ?? ""),
  };

  const parsed = reviewSchema.safeParse(raw);
  if (!parsed.success) {
    redirect("/calificar?error=1");
  }

  try {
    await prisma.review.create({
      data: {
        clientName: parsed.data.clientName || null,
        attention: parsed.data.attention,
        cleanliness: parsed.data.cleanliness,
        games: parsed.data.games,
        organization: parsed.data.organization,
        comment: parsed.data.comment || null,
      },
    });
  } catch (error) {
    console.error("submitReview", error);
    redirect("/calificar?error=1");
  }

  redirect("/calificar?ok=1");
}
