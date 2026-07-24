import { notFound } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { POINTS_PER_VISIT } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { registerCheckInVisit } from "./actions";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ ok?: string; error?: string }>;
};

export default async function CheckInPage({ params, searchParams }: Props) {
  const { userId } = await params;
  const query = await searchParams;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      visits: { orderBy: { visitDate: "desc" }, take: 5 },
      _count: { select: { visits: true } },
    },
  });

  if (!user) notFound();

  const pointsAgg = await prisma.visit.aggregate({
    where: { userId },
    _sum: { points: true },
  });
  const totalPoints = pointsAgg._sum.points ?? 0;

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-4 py-8 text-white">
      <p className="text-sm font-bold uppercase tracking-wide text-[#b8e63b]">
        Check-in Happy Jump
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold">
        {user.firstName} {user.lastName}
      </h1>
      <p className="mt-1 font-semibold text-white/55">{user.email}</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10">
          <p className="text-xs font-bold uppercase text-white/45">Visitas</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#b8e63b]">
            {user._count.visits}
          </p>
        </div>
        <div className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10">
          <p className="text-xs font-bold uppercase text-white/45">Puntos</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#b8e63b]">
            {totalPoints}
          </p>
        </div>
      </div>

      {query.ok === "1" ? (
        <div className="mt-5 rounded-3xl bg-[#3cb371]/20 p-4 ring-1 ring-[#3cb371]/40">
          <p className="font-display text-xl font-bold text-[#b8e63b]">
            Visita registrada
          </p>
          <p className="mt-1 text-sm font-semibold text-white/75">
            Se sumaron los puntos al cliente.
          </p>
        </div>
      ) : null}

      {query.error === "1" ? (
        <p className="mt-5 rounded-2xl bg-[#ff5c4d]/20 px-4 py-3 text-sm font-bold text-[#ffb4ad]">
          No se pudo registrar. Revisa los datos.
        </p>
      ) : null}

      <form
        action={registerCheckInVisit}
        className="mt-6 space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <input type="hidden" name="userId" value={user.id} />
        <h2 className="font-display text-xl font-bold">Registrar visita</h2>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-white/60">Actividad</span>
          <input
            name="activity"
            defaultValue="Zona trampolines"
            required
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none ring-2 ring-transparent placeholder:text-white/35 focus:ring-[#1cb5e0]"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-white/60">Puntos</span>
          <input
            name="points"
            type="number"
            min={0}
            defaultValue={POINTS_PER_VISIT}
            required
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none ring-2 ring-transparent focus:ring-[#1cb5e0]"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-2xl bg-[#1cb5e0] py-3.5 font-display text-lg font-bold text-white"
        >
          Sumar visita (+{POINTS_PER_VISIT} pts)
        </button>
      </form>

      {user.visits.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-lg font-bold">Últimas visitas</h2>
          <div className="mt-3 space-y-2">
            {user.visits.map((visit) => (
              <div
                key={visit.id}
                className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-semibold text-white/65"
              >
                {format(visit.visitDate, "d MMM yyyy HH:mm", { locale: es })} ·{" "}
                {visit.activity} · +{visit.points}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
