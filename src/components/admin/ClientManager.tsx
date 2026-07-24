"use client";

import { FormEvent, useEffect, useState } from "react";
import { format } from "date-fns";

type Child = { id: string; name: string; birthday: string };
type Visit = { id: string; activity: string; visitDate: string; points: number };
type UserRow = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  createdAt: string;
  children: Child[];
  visits: Visit[];
  _count: { visits: number };
  totalPoints: number;
};

export function ClientManager() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [activity, setActivity] = useState("Zona trampolines");
  const [points, setPoints] = useState("10");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/users");
    if (res.ok) setUsers(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function addVisit(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: selected,
          activity,
          points: Number(points),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setMessage("Visita registrada");
      setActivity("Zona trampolines");
      setPoints("10");
      await load();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={addVisit}
        className="space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Registrar visita</h2>
        <select
          required
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
        >
          <option value="">Selecciona cliente</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.firstName} {u.lastName} · {u.email}
            </option>
          ))}
        </select>
        <input
          required
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          placeholder="Actividad"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <input
          required
          type="number"
          min={0}
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
        />
        {message ? <p className="text-sm font-bold text-[#b8e63b]">{message}</p> : null}
        <button
          type="submit"
          disabled={loading || !selected}
          className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold disabled:opacity-50"
        >
          {loading ? "Guardando..." : "Registrar visita"}
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">
          Clientes registrados ({users.length})
        </h2>
        {users.length === 0 ? (
          <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
            Aún no hay clientes registrados.
          </p>
        ) : (
          users.map((user) => (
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
                  Niños:{" "}
                  {user.children
                    .map(
                      (c) =>
                        `${c.name} (${format(new Date(c.birthday), "dd/MM")})`,
                    )
                    .join(", ")}
                </p>
              ) : null}
              {user.visits.length > 0 ? (
                <div className="mt-3 space-y-1 border-t border-white/10 pt-3">
                  {user.visits.map((v) => (
                    <p key={v.id} className="text-sm font-semibold text-white/55">
                      {format(new Date(v.visitDate), "dd/MM/yyyy")} · {v.activity} · +
                      {v.points}
                    </p>
                  ))}
                </div>
              ) : null}
            </article>
          ))
        )}
      </section>
    </div>
  );
}
