"use client";

import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";

type Song = {
  id: string;
  clientName: string | null;
  songTitle: string;
  artist: string;
  status: string;
  createdAt: string;
};

export function SongManager() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/songs", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data)) {
        setSongs(data.filter((s: Song) => s.status !== "eliminada"));
        setLastUpdate(format(new Date(), "HH:mm:ss"));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 4000);
    return () => clearInterval(id);
  }, [load]);

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/songs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
  }

  if (loading) {
    return <p className="font-semibold text-white/60">Cargando solicitudes...</p>;
  }

  const pending = songs.filter((s) => s.status === "pendiente");
  const done = songs.filter((s) => s.status === "reproducida");

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-white/45">
          {lastUpdate ? `Actualizado ${lastUpdate}` : "Esperando solicitudes…"}
        </p>
        <button
          type="button"
          onClick={() => load()}
          className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#1cb5e0]"
        >
          Actualizar
        </button>
      </div>

      <section>
        <h2 className="font-display text-xl font-bold">
          Solicitudes pendientes ({pending.length})
        </h2>
        <div className="mt-3 space-y-3">
          {pending.length === 0 ? (
            <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
              No hay canciones pendientes. Se actualiza solo cada 4 segundos.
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
                  {format(new Date(song.createdAt), "HH:mm · dd/MM/yyyy")}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus(song.id, "reproducida")}
                    className="rounded-xl bg-[#1cb5e0] px-3 py-2 text-sm font-bold"
                  >
                    Reproducida
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus(song.id, "eliminada")}
                    className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {done.length > 0 ? (
        <section>
          <h2 className="font-display text-xl font-bold">Reproducidas</h2>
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
    </div>
  );
}
