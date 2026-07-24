"use client";

import { FormEvent, useEffect, useState } from "react";
import { format } from "date-fns";

type EventItem = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  eventDate: string;
  status: string;
};

export function EventManager() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [status, setStatus] = useState<"activo" | "inactivo">("activo");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/events?all=1");
    setEvents(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, eventDate, status, imageUrl: "" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al crear");
      setTitle("");
      setDescription("");
      setEventDate("");
      setStatus("activo");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear");
    } finally {
      setLoading(false);
    }
  }

  async function toggleStatus(event: EventItem) {
    const next = event.status === "activo" ? "inactivo" : "activo";
    await fetch(`/api/events/${event.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={onCreate}
        className="space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Crear evento</h2>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nombre del evento"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none ring-2 ring-transparent placeholder:text-white/35 focus:ring-[#1cb5e0]"
        />
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción"
          rows={4}
          className="w-full resize-none rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none ring-2 ring-transparent placeholder:text-white/35 focus:ring-[#1cb5e0]"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            type="datetime-local"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "activo" | "inactivo")}
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          >
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        {error ? <p className="text-sm font-bold text-[#ff5c4d]">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold disabled:opacity-60"
        >
          {loading ? "Guardando..." : "Crear evento"}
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
                  {format(new Date(event.eventDate), "dd/MM/yyyy HH:mm")} ·{" "}
                  {event.status}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleStatus(event)}
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold"
                >
                  {event.status === "activo" ? "Desactivar" : "Activar"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(event.id)}
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                >
                  Eliminar
                </button>
              </div>
            </div>
            <p className="mt-2 line-clamp-2 font-semibold text-white/70">
              {event.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
