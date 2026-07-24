import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { userLoginAction } from "./actions";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginClientePage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader title="Inicia sesión" subtitle="Accede a tu cuenta Happy Jump." />

      <form
        action={userLoginAction}
        className="animate-pop space-y-4 rounded-3xl bg-white/85 p-5 shadow-lg ring-1 ring-white"
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Correo</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-2xl bg-mist/70 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:bg-white focus:ring-sky"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Contraseña</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-2xl bg-mist/70 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:bg-white focus:ring-sky"
          />
        </label>

        {params.error === "1" ? (
          <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
            Correo o contraseña incorrectos
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-sky to-sky-deep py-4 font-display text-lg font-bold text-white"
        >
          Entrar
        </button>

        <p className="text-center text-sm font-semibold text-ink/55">
          ¿No tienes cuenta?{" "}
          <Link href="/registro" className="font-bold text-sky-deep">
            Regístrate
          </Link>
        </p>
      </form>
    </main>
  );
}
