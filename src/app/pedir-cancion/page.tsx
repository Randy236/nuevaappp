import { PageHeader } from "@/components/PageHeader";
import { submitSongRequest } from "./actions";

type Props = {
  searchParams: Promise<{ ok?: string; error?: string }>;
};

export default async function PedirCancionPage({ searchParams }: Props) {
  const params = await searchParams;

  if (params.ok === "1") {
    return (
      <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
        <PageHeader
          title="Pedir una canción"
          subtitle="La encargada revisará tu solicitud."
        />
        <div className="animate-bounce-once rounded-3xl bg-white/85 p-6 text-center shadow-lg ring-1 ring-white">
          <p className="font-display text-2xl font-bold text-[#3cb371]">
            Solicitud enviada
          </p>
          <p className="mt-2 font-semibold text-ink/65">
            ¡Gracias! Pronto podrían escuchar tu canción.
          </p>
          <a
            href="/pedir-cancion"
            className="mt-6 inline-flex rounded-2xl bg-sky px-5 py-3 font-bold text-white transition hover:bg-sky-deep"
          >
            Pedir otra
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Pedir una canción"
        subtitle="La encargada revisará tu solicitud."
      />

      <form
        action={submitSongRequest}
        className="animate-pop space-y-4 rounded-3xl bg-white/85 p-5 shadow-lg ring-1 ring-white"
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">
            Nombre (opcional)
          </span>
          <input
            name="clientName"
            placeholder="Juan"
            autoComplete="name"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Canción</span>
          <input
            name="songTitle"
            required
            placeholder="Despacito"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Artista</span>
          <input
            name="artist"
            required
            placeholder="Luis Fonsi"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        {params.error ? (
          <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
            {decodeURIComponent(params.error)}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-sky to-sky-deep py-4 font-display text-lg font-bold text-white shadow-md"
        >
          Enviar solicitud
        </button>
      </form>
    </main>
  );
}
