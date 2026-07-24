"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { songRequestSchema } from "@/lib/validations";

export async function submitSongRequest(formData: FormData) {
  const raw = {
    clientName: String(formData.get("clientName") ?? ""),
    songTitle: String(formData.get("songTitle") ?? ""),
    artist: String(formData.get("artist") ?? ""),
  };

  const parsed = songRequestSchema.safeParse(raw);
  if (!parsed.success) {
    redirect(
      `/pedir-cancion?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Datos inválidos")}`,
    );
  }

  try {
    await prisma.songRequest.create({
      data: {
        clientName: parsed.data.clientName || null,
        songTitle: parsed.data.songTitle,
        artist: parsed.data.artist,
      },
    });
  } catch (error) {
    console.error("submitSongRequest", error);
    redirect("/pedir-cancion?error=" + encodeURIComponent("No se pudo enviar"));
  }

  redirect("/pedir-cancion?ok=1");
}
