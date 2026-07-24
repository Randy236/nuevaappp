import { PageHeader } from "@/components/PageHeader";
import { StarRating } from "@/components/StarRating";
import { submitReview } from "./actions";

const categories = [
  { key: "attention", label: "Atención" },
  { key: "cleanliness", label: "Limpieza" },
  { key: "games", label: "Juegos" },
  { key: "organization", label: "Organización" },
] as const;

type Props = {
  searchParams: Promise<{ ok?: string; error?: string }>;
};

export default async function CalificarPage({ searchParams }: Props) {
  const params = await searchParams;

  if (params.ok === "1") {
    return (
      <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
        <PageHeader
          title="Calificar experiencia"
          subtitle="Evalúa tu visita y ayúdanos a mejorar."
        />
        <div className="animate-bounce-once rounded-3xl bg-white/85 p-6 text-center shadow-lg ring-1 ring-white">
          <p className="font-display text-2xl font-bold text-[#3cb371]">
            ¡Gracias por tu opinión!
          </p>
          <p className="mt-2 font-semibold text-ink/65">
            Tu reseña ya llegó al equipo de Happy Jump.
          </p>
          <a
            href="/calificar"
            className="mt-6 inline-flex rounded-2xl bg-[#3cb371] px-5 py-3 font-bold text-white"
          >
            Enviar otra
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Calificar experiencia"
        subtitle="Toca las estrellas: se ponen doradas al elegirlas."
      />

      <form
        action={submitReview}
        className="animate-pop space-y-5 rounded-3xl bg-white/90 p-5 shadow-lg ring-1 ring-white"
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">
            Nombre (opcional)
          </span>
          <input
            name="clientName"
            placeholder="Carlos"
            autoComplete="name"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        <div className="space-y-5">
          {categories.map((cat) => (
            <StarRating key={cat.key} name={cat.key} label={cat.label} />
          ))}
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">
            ¿Qué podemos mejorar?
          </span>
          <textarea
            name="comment"
            rows={4}
            placeholder="Excelente atención, los niños se divirtieron mucho."
            className="w-full resize-none rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        {params.error === "1" ? (
          <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
            Elige las estrellas en todas las categorías e intenta de nuevo.
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-[#7ed957] to-[#3cb371] py-4 font-display text-lg font-bold text-white shadow-md transition hover:brightness-105"
        >
          Enviar
        </button>
      </form>
    </main>
  );
}
