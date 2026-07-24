import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { songRequestSchema } from "@/lib/validations";

export async function GET() {
  const songs = await prisma.songRequest.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(songs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = songRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const song = await prisma.songRequest.create({
      data: {
        clientName: parsed.data.clientName || null,
        songTitle: parsed.data.songTitle,
        artist: parsed.data.artist,
      },
    });

    return NextResponse.json(song, { status: 201 });
  } catch (error) {
    console.error("POST /api/songs", error);
    return NextResponse.json({ error: "No se pudo enviar la solicitud" }, { status: 500 });
  }
}
