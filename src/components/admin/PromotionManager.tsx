"use client";

import { FormEvent, useEffect, useState } from "react";
import { format } from "date-fns";

type UserOption = { id: string; firstName: string; lastName: string; email: string };
type Promo = {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  target: string;
  status: string;
  userId: string | null;
  user?: { firstName: string; lastName: string; email: string } | null;
};

const targets = [
  { value: "registrados", label: "Clientes registrados" },
  { value: "todos", label: "Todos (público)" },
  { value: "cumpleanos", label: "Cumpleaños próximos" },
  { value: "personal", label: "Personal (un cliente)" },
];

export function PromotionManager() {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [users, setUsers] = useState<UserOption[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [target, setTarget] = useState("registrados");
  const [userId, setUserId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const [pRes, uRes] = await Promise.all([
      fetch("/api/admin/promotions"),
      fetch("/api/admin/users"),
    ]);
    if (pRes.ok) setPromos(await pRes.json());
    if (uRes.ok) {
      const data = await uRes.json();
      setUsers(
        data.map((u: UserOption & { id: string }) => ({
          id: u.id,
          firstName: u.firstName,
          lastName: u.lastName,
          email: u.email,
        })),
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/promotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          startDate,
          endDate,
          target,
          userId: target === "personal" ? userId : null,
          status: "activo",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setTitle("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setTarget("registrados");
      setUserId("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  async function toggle(promo: Promo) {
    const next = promo.status === "activo" ? "inactivo" : "activo";
    await fetch(`/api/admin/promotions/${promo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    await load();
  }

  async function remove(id: string) {
    await fetch(`/api/admin/promotions/${id}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={onCreate}
        className="space-y-3 rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
      >
        <h2 className="font-display text-xl font-bold">Crear promoción</h2>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nombre"
          className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción"
          rows={3}
          className="w-full resize-none rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none placeholder:text-white/35"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
          <input
            required
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full rounded-2xl bg-white/10 px-4 py-3 font-semibold text-white outline-none"
          />
        </div>
        <select
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
        >
          {targets.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {target === "personal" ? (
          <select
            required
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full rounded-2xl bg-white px-4 py-3 font-semibold text-ink outline-none"
          >
            <option value="">Cliente objetivo</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.firstName} {u.lastName} · {u.email}
              </option>
            ))}
          </select>
        ) : null}
        {error ? <p className="text-sm font-bold text-[#ff5c4d]">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-2xl bg-[#1cb5e0] px-4 py-3 font-bold disabled:opacity-60"
        >
          {loading ? "Guardando..." : "Crear promoción"}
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
                  {format(new Date(promo.startDate), "dd/MM/yyyy")} —{" "}
                  {format(new Date(promo.endDate), "dd/MM/yyyy")} · {promo.target} ·{" "}
                  {promo.status}
                </p>
                {promo.user ? (
                  <p className="text-sm font-semibold text-[#b8e63b]">
                    Para: {promo.user.firstName} {promo.user.lastName}
                  </p>
                ) : null}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggle(promo)}
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold"
                >
                  {promo.status === "activo" ? "Desactivar" : "Activar"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(promo.id)}
                  className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#ff5c4d]"
                >
                  Eliminar
                </button>
              </div>
            </div>
            <p className="mt-2 line-clamp-2 font-semibold text-white/70">{promo.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
