import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validations";

export async function GET() {
  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(reviews);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const review = await prisma.review.create({
      data: {
        clientName: parsed.data.clientName || null,
        attention: parsed.data.attention,
        cleanliness: parsed.data.cleanliness,
        games: parsed.data.games,
        organization: parsed.data.organization,
        comment: parsed.data.comment || null,
      },
    });

    return NextResponse.json(review, { status: 201 });
  } catch {
    return NextResponse.json({ error: "No se pudo enviar la reseña" }, { status: 500 });
  }
}
