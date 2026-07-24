import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { visitSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    const parsed = visitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({ where: { id: parsed.data.userId } });
    if (!user) {
      return NextResponse.json({ error: "Cliente no encontrado" }, { status: 404 });
    }

    const visit = await prisma.visit.create({
      data: {
        userId: parsed.data.userId,
        activity: parsed.data.activity,
        points: parsed.data.points,
        notes: parsed.data.notes || null,
        visitDate: parsed.data.visitDate ? new Date(parsed.data.visitDate) : new Date(),
      },
    });

    return NextResponse.json(visit, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "No se pudo registrar la visita" }, { status: 500 });
  }
}
