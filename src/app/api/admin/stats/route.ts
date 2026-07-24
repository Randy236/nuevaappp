import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdmin();

    const [pendingSongs, activeEvents, reviews, totalSongs] = await Promise.all([
      prisma.songRequest.count({ where: { status: "pendiente" } }),
      prisma.event.count({ where: { status: "activo" } }),
      prisma.review.findMany({ select: { attention: true, cleanliness: true, games: true, organization: true } }),
      prisma.songRequest.count(),
    ]);

    const avg =
      reviews.length === 0
        ? 0
        : reviews.reduce((sum, r) => {
            return sum + (r.attention + r.cleanliness + r.games + r.organization) / 4;
          }, 0) / reviews.length;

    return NextResponse.json({
      pendingSongs,
      activeEvents,
      totalReviews: reviews.length,
      totalSongs,
      averageRating: Math.round(avg * 10) / 10,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
    return NextResponse.json({ error: "Error al cargar estadísticas" }, { status: 500 });
  }
}
