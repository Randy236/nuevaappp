import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import QRCode from "qrcode";
import { getUserSession } from "@/lib/auth";
import { POINT_REWARDS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

async function getAppOrigin() {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const isLocal = host.includes("localhost") || host.startsWith("127.0.0.1");
  const proto = h.get("x-forwarded-proto") || (isLocal ? "http" : "https");
  return `${proto}://${host}`;
}

export default async function MisVisitasPage() {
  const session = await getUserSession();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) redirect("/login");

  const visits = await prisma.visit.findMany({
    where: { userId: session.userId },
    orderBy: { visitDate: "desc" },
  });
  const totalPoints = visits.reduce((sum, v) => sum + v.points, 0);

  const origin = await getAppOrigin();
  const checkInUrl = `${origin}/admin/checkin/${user.id}`;
  const qrDataUrl = await QRCode.toDataURL(checkInUrl, {
    margin: 1,
    width: 280,
    color: { dark: "#0c2a3a", light: "#ffffff" },
  });

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader title="Mis visitas" backHref="/mi-cuenta" />

      <section className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white">
          <p className="text-xs font-bold uppercase tracking-wide text-ink/45">Visitas</p>
          <p className="mt-1 font-display text-3xl font-bold text-ink">{visits.length}</p>
        </div>
        <div className="rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white">
          <p className="text-xs font-bold uppercase tracking-wide text-ink/45">Puntos</p>
          <p className="mt-1 font-display text-3xl font-bold text-sky-deep">{totalPoints}</p>
        </div>
      </section>

      <section className="mb-5 rounded-3xl bg-white/90 p-5 text-center shadow-lg ring-1 ring-white">
        <p className="font-display text-lg font-bold text-ink">Tu QR de visita</p>
        <p className="mt-1 text-sm font-semibold text-ink/55">
          Muestra este código a la encargada para registrar tu visita.
        </p>
        <div className="mx-auto mt-4 inline-block rounded-2xl bg-white p-3 shadow-sm ring-1 ring-mist">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={qrDataUrl} alt="Código QR de visita Happy Jump" width={220} height={220} />
        </div>
        <p className="mt-3 text-xs font-semibold text-ink/40">
          Solo el equipo Happy Jump puede escanearlo.
        </p>
      </section>

      <section className="mb-6 rounded-3xl bg-gradient-to-br from-[#0c2a3a] to-[#0a7ea4] p-5 text-white shadow-lg">
        <p className="font-display text-xl font-bold">Premios por puntos</p>
        <p className="mt-1 text-sm font-semibold text-white/70">
          Acumula puntos en cada visita y canjea beneficios.
        </p>
        <div className="mt-4 space-y-2.5">
          {POINT_REWARDS.map((reward) => {
            const unlocked = totalPoints >= reward.points;
            return (
              <div
                key={reward.points}
                className={`rounded-2xl px-4 py-3 ${
                  unlocked ? "bg-[#b8e63b]/25 ring-1 ring-[#b8e63b]/50" : "bg-white/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold">{reward.title}</p>
                    <p className="mt-0.5 text-sm font-semibold text-white/70">
                      {reward.description}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                      unlocked ? "bg-[#b8e63b] text-ink" : "bg-white/15 text-white/80"
                    }`}
                  >
                    {reward.points} pts
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-ink">Historial</h2>
        {visits.length === 0 ? (
          <p className="rounded-3xl bg-white/80 p-6 text-center font-semibold text-ink/60">
            Aún no tienes visitas. ¡Enseña tu QR en caja!
          </p>
        ) : (
          visits.map((visit, index) => (
            <article
              key={visit.id}
              className="rounded-3xl bg-white/85 p-5 shadow-md ring-1 ring-white"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-sky-deep">
                    Visita #{visits.length - index}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-ink">
                    {visit.activity}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink/55">
                    {format(visit.visitDate, "d 'de' MMMM yyyy", { locale: es })}
                  </p>
                </div>
                <p className="rounded-full bg-lime/40 px-3 py-1 text-sm font-bold text-ink">
                  +{visit.points} pts
                </p>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
