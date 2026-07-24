import Link from "next/link";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { clearUserSessionCookie, getUserSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isBirthdaySoon } from "@/lib/promotions";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

async function logoutAction() {
  "use server";
  await clearUserSessionCookie();
  redirect("/");
}

export default async function MiCuentaPage() {
  const session = await getUserSession();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: {
      children: true,
      visits: { orderBy: { visitDate: "desc" }, take: 3 },
      _count: { select: { visits: true } },
    },
  });

  if (!user) redirect("/login");

  const pointsAgg = await prisma.visit.aggregate({
    where: { userId: user.id },
    _sum: { points: true },
  });
  const totalPoints = pointsAgg._sum.points ?? 0;
  const birthdayKids = user.children.filter((c) => isBirthdaySoon(c.birthday));

  const links = [
    {
      href: "/mi-cuenta/visitas",
      title: "Mis visitas",
      subtitle: `${user._count.visits} registradas`,
      accent: "from-sky to-sky-deep",
    },
    {
      href: "/mi-cuenta/promociones",
      title: "Mis promociones",
      subtitle: "Beneficios exclusivos",
      accent: "from-[#ff8a3d] to-[#ff5c4d]",
    },
    {
      href: "/mi-cuenta/cumpleanos",
      title: "Cumpleaños",
      subtitle: "Registra a tus niños",
      accent: "from-[#7ed957] to-[#3cb371]",
    },
  ];

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title={`Hola, ${user.firstName}`}
        subtitle="Tu perfil Happy Jump Experience"
      />

      <section className="animate-pop mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white">
          <p className="text-xs font-bold uppercase tracking-wide text-ink/45">Visitas</p>
          <p className="mt-1 font-display text-3xl font-bold text-ink">{user._count.visits}</p>
        </div>
        <div className="rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white">
          <p className="text-xs font-bold uppercase tracking-wide text-ink/45">Puntos</p>
          <p className="mt-1 font-display text-3xl font-bold text-sky-deep">{totalPoints}</p>
        </div>
      </section>

      {birthdayKids.length > 0 ? (
        <div className="animate-bounce-once mb-5 rounded-3xl bg-gradient-to-r from-[#ff8a3d] to-[#ff5c4d] p-4 text-white shadow-lg">
          <p className="font-display text-lg font-bold">
            {birthdayKids[0].name} cumple años pronto
          </p>
          <p className="mt-1 text-sm font-semibold text-white/90">
            Reserva tu cumpleaños en Happy Jump.
          </p>
        </div>
      ) : null}

      <nav className="space-y-3">
        {links.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            className={`animate-pop stagger-${i + 1} flex items-center gap-4 rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white transition hover:-translate-y-0.5`}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} font-display text-white`}
            >
              ›
            </span>
            <span>
              <span className="block font-display text-lg font-bold text-ink">{item.title}</span>
              <span className="text-sm font-semibold text-ink/55">{item.subtitle}</span>
            </span>
          </Link>
        ))}
      </nav>

      {user.visits.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-ink">Últimas visitas</h2>
          <div className="mt-3 space-y-2">
            {user.visits.map((visit) => (
              <div
                key={visit.id}
                className="rounded-2xl bg-white/75 px-4 py-3 font-semibold text-ink/75 ring-1 ring-white"
              >
                <p className="font-bold text-ink">{visit.activity}</p>
                <p className="text-sm text-ink/50">
                  {format(visit.visitDate, "d MMM yyyy", { locale: es })} · +{visit.points} pts
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <form action={logoutAction} className="mt-8">
        <button
          type="submit"
          className="w-full rounded-2xl bg-ink/90 py-3.5 font-bold text-white"
        >
          Cerrar sesión
        </button>
      </form>
    </main>
  );
}
