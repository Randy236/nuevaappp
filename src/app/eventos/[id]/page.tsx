import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EventoDetallePage({ params }: Props) {
  const { id } = await params;
  const event = await prisma.event.findUnique({ where: { id } });
  if (!event || event.status !== "activo") notFound();

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader title={event.title} backHref="/eventos" />

      <article className="animate-pop overflow-hidden rounded-3xl bg-white/85 shadow-lg ring-1 ring-white">
        <div className="h-36 bg-gradient-to-br from-[#ff8a3d] via-[#ff5c4d] to-[#e83a6a] p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-white/85">
            Fecha
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {format(event.eventDate, "d 'de' MMMM yyyy", { locale: es })}
          </p>
        </div>
        <div className="space-y-4 p-6">
          <p className="whitespace-pre-line font-semibold leading-relaxed text-ink/75">
            {event.description}
          </p>
          <Link
            href="/eventos"
            className="inline-flex rounded-2xl bg-sky px-4 py-2.5 text-sm font-bold text-white"
          >
            Ver más eventos
          </Link>
        </div>
      </article>
    </main>
  );
}
