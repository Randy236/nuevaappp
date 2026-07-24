import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

export default async function EventosPage() {
  const events = await prisma.event.findMany({
    where: { status: "activo" },
    orderBy: { eventDate: "asc" },
  });

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Próximos eventos"
        subtitle="Actividades especiales en Happy Jump."
      />

      <div className="space-y-4">
        {events.length === 0 ? (
          <p className="rounded-3xl bg-white/80 p-6 text-center font-semibold text-ink/60">
            Pronto anunciaremos nuevos eventos.
          </p>
        ) : (
          events.map((event, i) => (
            <article
              key={event.id}
              className={`animate-pop stagger-${Math.min(i + 1, 5)} overflow-hidden rounded-3xl bg-white/85 shadow-lg ring-1 ring-white`}
            >
              <div className="h-28 bg-gradient-to-br from-[#ff8a3d] via-[#ff5c4d] to-[#e83a6a] p-5">
                <p className="font-display text-2xl font-bold text-white drop-shadow">
                  {event.title}
                </p>
                <p className="mt-1 text-sm font-bold text-white/90">
                  {format(event.eventDate, "d 'de' MMMM yyyy", { locale: es })}
                </p>
              </div>
              <div className="p-5">
                <p className="line-clamp-3 font-semibold leading-relaxed text-ink/70">
                  {event.description}
                </p>
                <Link
                  href={`/eventos/${event.id}`}
                  className="mt-4 inline-flex rounded-2xl bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-sky-deep"
                >
                  Más información
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </main>
  );
}
