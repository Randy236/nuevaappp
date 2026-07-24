import Image from "next/image";
import Link from "next/link";
import { adminLoginAction } from "./actions";

type Props = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const nextPath = params.next?.startsWith("/") ? params.next : "/admin";

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 text-ink shadow-2xl">
        <Image
          src="/logo-mark.png"
          alt="Happy Jump"
          width={280}
          height={200}
          priority
          className="mx-auto h-auto w-44 drop-shadow-md"
        />
        <p className="mt-4 text-center font-semibold text-ink/55">Panel del equipo</p>

        <form action={adminLoginAction} className="mt-6 space-y-4">
          <input type="hidden" name="next" value={nextPath} />
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-ink/70">Usuario</span>
            <input
              name="username"
              required
              autoComplete="username"
              className="w-full rounded-2xl bg-mist/80 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:ring-sky"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-bold text-ink/70">Contraseña</span>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-2xl bg-mist/80 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:ring-sky"
            />
          </label>

          {params.error === "1" ? (
            <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
              Usuario o contraseña incorrectos
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-sky to-sky-deep py-3.5 font-display text-lg font-bold text-white"
          >
            Ingresar
          </button>
        </form>

        <Link href="/" className="mt-5 block text-center text-sm font-bold text-sky-deep">
          ← Volver a la vista cliente
        </Link>
      </div>
    </main>
  );
}
