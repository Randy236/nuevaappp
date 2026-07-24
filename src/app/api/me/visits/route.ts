import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await requireUser();
    const visits = await prisma.visit.findMany({
      where: { userId: session.userId },
      orderBy: { visitDate: "desc" },
    });
    const totalPoints = visits.reduce((sum, v) => sum + v.points, 0);
    return NextResponse.json({ visits, totalPoints, count: visits.length });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar visitas" }, { status: 500 });
  }
}
