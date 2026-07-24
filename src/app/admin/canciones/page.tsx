import { format } from "date-fns";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";
import {
  clearPlayedSongs,
  markSongDeleted,
  markSongPlayed,
} from "./actions";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ confirmClear?: string }>;
};

export default async function AdminCancionesPage({ searchParams }: Props) {
  const params = await searchParams;
  const songs = await prisma.songRequest.findMany({
    where: { status: { not: "eliminada" } },
    orderBy: { createdAt: "desc" },
  });

  const pending = songs.filter((s) => s.status === "pendiente");
  const done = songs.filter((s) => s.status === "reproducida");
  const trashCount = await prisma.songRequest.count({
    where: { status: { in: ["reproducida", "eliminada"] } },
  });

  return (
    <AdminShell title="Gestión de canciones">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Canciones</h1>

        {trashCount > 0 ? (
          params.confirmClear === "1" ? (
            <div className="rounded-2xl bg-[#ff5c4d]/15 p-3 ring-1 ring-[#ff5c4d]/40">
              <p className="text-sm font-bold text-[#ffb4ad]">
                ¿Borrar {trashCount} canción(es) reproducidas/eliminadas?
              </p>
              <div className="mt-2 flex gap-2">
                <form action={clearPlayedSongs}>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#ff5c4d] px-3 py-2 text-sm font-bold"
                  >
                    Sí, borrar todas
                  </button>
                </form>
                <a
                  href="/admin/canciones"
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold"
                >
                  Cancelar
                </a>
              </div>
            </div>
          ) : (
            <a
              href="/admin/canciones?confirmClear=1"
              className="rounded-2xl bg-white/10 px-4 py-2.5 text-sm font-bold hover:bg-[#ff5c4d]"
            >
              Limpiar reproducidas ({done.length})
            </a>
          )
        ) : null}
      </div>

      <p className="mb-5 text-sm font-semibold text-white/45">
        Al final del día puedes limpiar las reproducidas para no llenar la base de datos.
      </p>

      <section>
        <h2 className="font-display text-xl font-bold">
          Solicitudes pendientes ({pending.length})
        </h2>
        <div className="mt-3 space-y-3">
          {pending.length === 0 ? (
            <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
              No hay canciones pendientes.
            </p>
          ) : (
            pending.map((song) => (
              <article
                key={song.id}
                className="rounded-3xl bg-white/10 p-4 ring-1 ring-white/10"
              >
                <p className="font-display text-lg font-bold">
                  {song.clientName || "Anónimo"}
                </p>
                <p className="mt-1 font-semibold text-[#b8e63b]">
                  {song.songTitle} — {song.artist}
                </p>
                <p className="mt-1 text-sm font-semibold text-white/50">
                  {format(song.createdAt, "HH:mm · dd/MM/yyyy")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <form action={markSongPlayed}>
                    <input type="hidden" name="id" value={song.id} />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#1cb5e0] px-3 py-2 text-sm font-bold"
                    >
                      Reproducida
                    </button>
                  </form>
                  <form action={markSongDeleted}>
                    <input type="hidden" name="id" value={song.id} />
                    <button
                      type="submit"
                      className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                    >
                      Eliminar
                    </button>
                  </form>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {done.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold">
            Reproducidas ({done.length})
          </h2>
          <div className="mt-3 space-y-2">
            {done.map((song) => (
              <div
                key={song.id}
                className="rounded-2xl bg-white/5 px-4 py-3 text-sm font-semibold text-white/60"
              >
                {song.songTitle} — {song.artist}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </AdminShell>
  );
}
