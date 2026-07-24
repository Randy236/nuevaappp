import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { isBirthdaySoon } from "@/lib/promotions";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await requireUser();
    const now = new Date();

    const [children, promotions] = await Promise.all([
      prisma.child.findMany({ where: { userId: session.userId } }),
      prisma.promotion.findMany({
        where: {
          status: "activo",
          startDate: { lte: now },
          endDate: { gte: now },
          OR: [
            { target: "todos" },
            { target: "registrados" },
            { target: "personal", userId: session.userId },
            { target: "cumpleanos" },
          ],
        },
        orderBy: { endDate: "asc" },
      }),
    ]);

    const hasBirthdaySoon = children.some((c) => isBirthdaySoon(c.birthday));

    const visible = promotions.filter((p) => {
      if (p.target === "cumpleanos") return hasBirthdaySoon;
      if (p.target === "personal") return p.userId === session.userId;
      return true;
    });

    return NextResponse.json({
      promotions: visible,
      birthdayReminder: hasBirthdaySoon
        ? children
            .filter((c) => isBirthdaySoon(c.birthday))
            .map((c) => ({ name: c.name, birthday: c.birthday }))
        : [],
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar promociones" }, { status: 500 });
  }
}
