import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { promotionSchema } from "@/lib/validations";

export async function GET() {
  try {
    await requireAdmin();
    const promotions = await prisma.promotion.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { firstName: true, lastName: true, email: true } } },
    });
    return NextResponse.json(promotions);
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const parsed = promotionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    if (parsed.data.target === "personal" && !parsed.data.userId) {
      return NextResponse.json(
        { error: "Selecciona un cliente para la promoción personal" },
        { status: 400 },
      );
    }

    const promotion = await prisma.promotion.create({
      data: {
        title: parsed.data.title,
        description: parsed.data.description,
        startDate: new Date(parsed.data.startDate),
        endDate: new Date(parsed.data.endDate),
        target: parsed.data.target,
        userId: parsed.data.target === "personal" ? parsed.data.userId : null,
        status: parsed.data.status,
      },
    });

    return NextResponse.json(promotion, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "No se pudo crear" }, { status: 500 });
  }
}
