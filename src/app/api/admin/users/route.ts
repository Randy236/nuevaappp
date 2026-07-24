import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await requireAdmin();
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        phone: true,
        email: true,
        createdAt: true,
        children: true,
        visits: { orderBy: { visitDate: "desc" }, take: 5 },
        _count: { select: { visits: true } },
      },
    });

    const withPoints = await Promise.all(
      users.map(async (u) => {
        const agg = await prisma.visit.aggregate({
          where: { userId: u.id },
          _sum: { points: true },
        });
        return { ...u, totalPoints: agg._sum.points ?? 0 };
      }),
    );

    return NextResponse.json(withPoints);
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar clientes" }, { status: 500 });
  }
}
