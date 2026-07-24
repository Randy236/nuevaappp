import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { registerUser } from "./actions";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function RegistroPage({ searchParams }: Props) {
  const params = await searchParams;
  const error = params.error ? decodeURIComponent(params.error) : "";

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Crea tu cuenta Happy Jump"
        subtitle="Obtén promociones y beneficios exclusivos."
      />

      <form
        action={registerUser}
        className="animate-pop space-y-3.5 rounded-3xl bg-white/85 p-5 shadow-lg ring-1 ring-white"
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-ink/70">Nombre</span>
            <input
              name="firstName"
              required
              className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-ink/70">Apellido</span>
            <input
              name="lastName"
              required
              className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">WhatsApp</span>
          <input
            name="phone"
            required
            placeholder="999 999 999"
            inputMode="tel"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Correo</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Contraseña</span>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            placeholder="Mínimo 6 caracteres"
            className="w-full rounded-2xl border-0 bg-mist/70 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
          />
        </label>

        <div className="rounded-2xl bg-mist/60 p-3.5">
          <label className="block">
            <span className="mb-1.5 block font-display text-base font-bold text-ink">
              Fecha de cumpleaños
            </span>
            <input
              name="childBirthday"
              type="date"
              className="w-full rounded-2xl border-0 bg-white/80 px-4 py-3.5 font-semibold text-ink outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-sky"
            />
          </label>
        </div>

        {error ? (
          <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-[#ff8a3d] to-[#ff5c4d] py-4 font-display text-lg font-bold text-white shadow-md"
        >
          Crear cuenta
        </button>

        <p className="text-center text-sm font-semibold text-ink/55">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="font-bold text-sky-deep">
            Inicia sesión
          </Link>
        </p>
      </form>
    </main>
  );
}
