import { format } from "date-fns";
import { AdminShell } from "@/components/admin/AdminShell";
import { POINTS_PER_VISIT } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { registerVisitAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminClientesPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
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

  return (
    <AdminShell title="Gestión de clientes">
      <h1 className="mb-4 font-display text-3xl font-bold">Clientes</h1>

      <form
        action={registerVisitAction}
        className="mb-8 space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Registrar visita</h2>
        <select
          name="userId"
          required
          className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
          defaultValue=""
        >
          <option value="" disabled>
            Selecciona cliente
          </option>
          {withPoints.map((u) => (
            <option key={u.id} value={u.id}>
              {u.firstName} {u.lastName} · {u.email}
            </option>
          ))}
        </select>
        <input
          name="activity"
          required
          defaultValue="Zona trampolines"
          placeholder="Actividad"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <input
          name="points"
          type="number"
          min={0}
          required
          defaultValue={POINTS_PER_VISIT}
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
        />
        <button
          type="submit"
          className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold"
        >
          Registrar visita
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">
          Clientes registrados ({withPoints.length})
        </h2>
        {withPoints.length === 0 ? (
          <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
            Aún no hay clientes registrados.
          </p>
        ) : (
          withPoints.map((user) => (
            <article
              key={user.id}
              className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-bold">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-sm font-semibold text-white/55">
                    {user.email} · {user.phone}
                  </p>
                </div>
                <div className="text-right text-sm font-bold text-[#b8e63b]">
                  <p>{user._count.visits} visitas</p>
                  <p>{user.totalPoints} pts</p>
                </div>
              </div>
              {user.children.length > 0 ? (
                <p className="mt-2 text-sm font-semibold text-white/70">
                  Cumpleaños:{" "}
                  {user.children
                    .map((c) => `${c.name} (${format(c.birthday, "dd/MM")})`)
                    .join(", ")}
                </p>
              ) : null}
              {user.visits.length > 0 ? (
                <div className="mt-3 space-y-1 border-t border-white/10 pt-3">
                  {user.visits.map((v) => (
                    <p key={v.id} className="text-sm font-semibold text-white/55">
                      {format(v.visitDate, "dd/MM/yyyy")} · {v.activity} · +{v.points}
                    </p>
                  ))}
                </div>
              ) : null}
              <a
                href={`/admin/checkin/${user.id}`}
                className="mt-3 inline-flex rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#1cb5e0]"
              >
                Check-in rápido
              </a>
            </article>
          ))
        )}
      </section>
    </AdminShell>
  );
}
