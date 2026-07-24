import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { childSchema } from "@/lib/validations";

export async function GET() {
  try {
    const session = await requireUser();
    const children = await prisma.child.findMany({
      where: { userId: session.userId },
      orderBy: { birthday: "asc" },
    });
    return NextResponse.json(children);
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireUser();
    const body = await request.json();
    const parsed = childSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }

    const child = await prisma.child.create({
      data: {
        userId: session.userId,
        name: parsed.data.name,
        birthday: new Date(parsed.data.birthday),
      },
    });

    return NextResponse.json(child, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "No se pudo guardar" }, { status: 500 });
  }
}
