import { format } from "date-fns";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";
import {
  createPromotionAction,
  deletePromotionAction,
  togglePromotionAction,
} from "./actions";

export const dynamic = "force-dynamic";

const targets = [
  { value: "registrados", label: "Clientes registrados" },
  { value: "todos", label: "Todos (público)" },
  { value: "cumpleanos", label: "Cumpleaños próximos" },
  { value: "personal", label: "Personal (un cliente)" },
];

export default async function AdminPromocionesPage() {
  const [promos, users] = await Promise.all([
    prisma.promotion.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { firstName: true, lastName: true, email: true } } },
    }),
    prisma.user.findMany({
      orderBy: { firstName: "asc" },
      select: { id: true, firstName: true, lastName: true, email: true },
    }),
  ]);

  return (
    <AdminShell title="Gestión de promociones">
      <h1 className="mb-4 font-display text-3xl font-bold">Promociones</h1>

      <form
        action={createPromotionAction}
        className="mb-8 space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Crear promoción</h2>
        <input
          name="title"
          required
          placeholder="Nombre"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <textarea
          name="description"
          required
          placeholder="Descripción"
          rows={3}
          className="w-full resize-none rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="startDate"
            required
            type="date"
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
          <input
            name="endDate"
            required
            type="date"
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
        </div>
        <select
          name="target"
          defaultValue="registrados"
          className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
        >
          {targets.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          name="userId"
          defaultValue=""
          className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
        >
          <option value="">Cliente (solo si es personal)</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.firstName} {u.lastName} · {u.email}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold">
          Crear promoción
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Promociones</h2>
        {promos.map((promo) => (
          <article
            key={promo.id}
            className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-bold">{promo.title}</p>
                <p className="text-sm font-semibold text-white/50">
                  {format(promo.startDate, "dd/MM/yyyy")} —{" "}
                  {format(promo.endDate, "dd/MM/yyyy")} · {promo.target} · {promo.status}
                </p>
                {promo.user ? (
                  <p className="text-sm font-semibold text-[#b8e63b]">
                    Para: {promo.user.firstName} {promo.user.lastName}
                  </p>
                ) : null}
              </div>
              <div className="flex gap-2">
                <form action={togglePromotionAction}>
                  <input type="hidden" name="id" value={promo.id} />
                  <input
                    type="hidden"
                    name="status"
                    value={promo.status === "activo" ? "inactivo" : "activo"}
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold"
                  >
                    {promo.status === "activo" ? "Desactivar" : "Activar"}
                  </button>
                </form>
                <form action={deletePromotionAction}>
                  <input type="hidden" name="id" value={promo.id} />
                  <button
                    type="submit"
                    className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                  >
                    Eliminar
                  </button>
                </form>
              </div>
            </div>
            <p className="mt-2 line-clamp-2 font-semibold text-white/70">{promo.description}</p>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
