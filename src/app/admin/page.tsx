import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [pendingSongs, activeEvents, reviews, totalSongs, registeredUsers, activePromos] =
    await Promise.all([
      prisma.songRequest.count({ where: { status: "pendiente" } }),
      prisma.event.count({ where: { status: "activo" } }),
      prisma.review.findMany({
        select: { attention: true, cleanliness: true, games: true, organization: true },
      }),
      prisma.songRequest.count(),
      prisma.user.count(),
      prisma.promotion.count({ where: { status: "activo" } }),
    ]);

  const avg =
    reviews.length === 0
      ? 0
      : reviews.reduce((sum, r) => {
          return sum + (r.attention + r.cleanliness + r.games + r.organization) / 4;
        }, 0) / reviews.length;

  const cards = [
    { label: "Clientes registrados", value: String(registeredUsers), href: "/admin/clientes" },
    { label: "Canciones pendientes", value: String(pendingSongs), href: "/admin/canciones" },
    {
      label: "Calificación promedio",
      value: `${Math.round(avg * 10) / 10} ★`,
      href: "/admin/resenas",
    },
    { label: "Reseñas recibidas", value: String(reviews.length), href: "/admin/resenas" },
    { label: "Próximos eventos", value: String(activeEvents), href: "/admin/eventos" },
    { label: "Promociones activas", value: String(activePromos), href: "/admin/promociones" },
    { label: "Solicitudes totales", value: String(totalSongs), href: "/admin/canciones" },
  ];

  return (
    <AdminShell title="Dashboard">
      <h1 className="font-display text-3xl font-bold">Happy Jump Dashboard</h1>
      <p className="mt-1 font-semibold text-white/55">
        Resumen rápido de la experiencia QR
      </p>

      <Link
        href="/admin/escanear"
        className="mt-5 flex items-center justify-between gap-3 rounded-3xl bg-gradient-to-r from-[#1cb5e0] to-[#0a7ea4] p-5 shadow-lg transition hover:brightness-110"
      >
        <div>
          <p className="font-display text-2xl font-bold">Escanear visita</p>
          <p className="mt-1 text-sm font-semibold text-white/85">
            Abre la cámara y lee el QR del cliente
          </p>
        </div>
        <span className="font-display text-3xl">›</span>
      </Link>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10 transition hover:bg-white/15"
          >
            <p className="text-sm font-bold text-white/55">{card.label}</p>
            <p className="mt-2 font-display text-3xl font-bold text-[#b8e63b]">
              {card.value}
            </p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
