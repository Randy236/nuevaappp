import Link from "next/link";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { getUserSession } from "@/lib/auth";
import { isBirthdaySoon } from "@/lib/promotions";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export default async function MisPromocionesPage() {
  const session = await getUserSession();
  if (!session) redirect("/login");

  const now = new Date();
  const [children, promotions] = await Promise.all([
    prisma.child.findMany({ where: { userId: session.userId } }),
    prisma.promotion.findMany({
      where: {
        status: "activo",
        startDate: { lte: now },
        endDate: { gte: now },
        OR: [
          { target: "todos" },
          { target: "registrados" },
          { target: "personal", userId: session.userId },
          { target: "cumpleanos" },
        ],
      },
      orderBy: { endDate: "asc" },
    }),
  ]);

  const hasBirthdaySoon = children.some((c) => isBirthdaySoon(c.birthday));
  const visible = promotions.filter((p) => {
    if (p.target === "cumpleanos") return hasBirthdaySoon;
    if (p.target === "personal") return p.userId === session.userId;
    return true;
  });

  const birthdayKids = children.filter((c) => isBirthdaySoon(c.birthday));

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Mis promociones"
        subtitle="Beneficios pensados para ti."
        backHref="/mi-cuenta"
      />

      {birthdayKids.length > 0 ? (
        <div className="mb-4 rounded-3xl bg-gradient-to-r from-[#ff8a3d] to-[#ff5c4d] p-4 text-white shadow-lg">
          <p className="font-display text-lg font-bold">
            {birthdayKids.map((c) => c.name).join(", ")} cumple años pronto
          </p>
          <p className="mt-1 text-sm font-semibold text-white/90">
            Reserva tu cumpleaños en Happy Jump.
          </p>
        </div>
      ) : null}

      <div className="space-y-3">
        {visible.length === 0 ? (
          <p className="rounded-3xl bg-white/80 p-6 text-center font-semibold text-ink/60">
            No hay promociones activas por ahora. Vuelve pronto.
          </p>
        ) : (
          visible.map((promo) => (
            <article
              key={promo.id}
              className="overflow-hidden rounded-3xl bg-white/85 shadow-md ring-1 ring-white"
            >
              <div className="bg-gradient-to-r from-sky to-sky-deep px-5 py-4">
                <p className="font-display text-xl font-bold text-white">{promo.title}</p>
                <p className="mt-1 text-sm font-semibold text-white/85">
                  Válido hasta {format(promo.endDate, "d 'de' MMMM yyyy", { locale: es })}
                </p>
              </div>
              <div className="p-5">
                <p className="whitespace-pre-line font-semibold leading-relaxed text-ink/75">
                  {promo.description}
                </p>
              </div>
            </article>
          ))
        )}
      </div>

      <Link
        href="/mi-cuenta"
        className="mt-6 inline-flex text-sm font-bold text-sky-deep"
      >
        ← Volver a mi cuenta
      </Link>
    </main>
  );
}
