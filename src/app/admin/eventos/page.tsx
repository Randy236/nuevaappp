import { format } from "date-fns";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";
import {
  createEventAction,
  deleteEventAction,
  toggleEventAction,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminEventosPage() {
  const events = await prisma.event.findMany({
    orderBy: { eventDate: "asc" },
  });

  return (
    <AdminShell title="Gestión de eventos">
      <h1 className="mb-4 font-display text-3xl font-bold">Eventos</h1>

      <form
        action={createEventAction}
        className="mb-8 space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Crear evento</h2>
        <input
          name="title"
          required
          placeholder="Nombre del evento"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <textarea
          name="description"
          required
          placeholder="Descripción"
          rows={4}
          className="w-full resize-none rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="eventDate"
            required
            type="datetime-local"
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
          <select
            name="status"
            defaultValue="activo"
            className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
          >
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        <button type="submit" className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold">
          Crear evento
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Eventos</h2>
        {events.map((event) => (
          <article
            key={event.id}
            className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-bold">{event.title}</p>
                <p className="text-sm font-semibold text-white/50">
                  {format(event.eventDate, "dd/MM/yyyy HH:mm")} · {event.status}
                </p>
              </div>
              <div className="flex gap-2">
                <form action={toggleEventAction}>
                  <input type="hidden" name="id" value={event.id} />
                  <input
                    type="hidden"
                    name="status"
                    value={event.status === "activo" ? "inactivo" : "activo"}
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold"
                  >
                    {event.status === "activo" ? "Desactivar" : "Activar"}
                  </button>
                </form>
                <form action={deleteEventAction}>
                  <input type="hidden" name="id" value={event.id} />
                  <button
                    type="submit"
                    className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                  >
                    Eliminar
                  </button>
                </form>
              </div>
            </div>
            <p className="mt-2 line-clamp-2 font-semibold text-white/70">
              {event.description}
            </p>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
