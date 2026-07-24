import Image from "next/image";
import Link from "next/link";
import { getUserSession } from "@/lib/auth";

type MenuItem = {
  href: string;
  title: string;
  subtitle: string;
  icon: string;
  accent: string;
};

const items: MenuItem[] = [
  {
    href: "/pedir-cancion",
    title: "Pedir una canción",
    subtitle: "Elige tu tema favorito",
    icon: "♪",
    accent: "from-[#1cb5e0] to-[#0a7ea4]",
  },
  {
    href: "/eventos",
    title: "Próximos eventos",
    subtitle: "Fiestas y actividades",
    icon: "★",
    accent: "from-[#ff8a3d] to-[#ff5c4d]",
  },
  {
    href: "/calificar",
    title: "Calificar experiencia",
    subtitle: "Cuéntanos cómo te fue",
    icon: "♥",
    accent: "from-[#7ed957] to-[#3cb371]",
  },
  {
    href: "/redes",
    title: "Redes sociales",
    subtitle: "Síguenos y únete",
    icon: "◎",
    accent: "from-[#5b8def] to-[#3a6fd8]",
  },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getUserSession();

  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5 pb-10 pt-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden"
      >
        <div className="animate-float absolute -left-8 top-10 h-28 w-28 rounded-full bg-[#b8e63b]/30 blur-2xl" />
        <div className="animate-float absolute -right-6 top-24 h-36 w-36 rounded-full bg-[#1cb5e0]/35 blur-2xl [animation-delay:1s]" />
      </div>

      <header className="animate-pop relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-2">
          <div
            aria-hidden
            className="absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle,rgba(184,230,59,0.35)_0%,transparent_70%)] blur-xl"
          />
          <Image
            src="/logo-mark.png"
            alt="Happy Jump"
            width={480}
            height={350}
            priority
            className="animate-float relative z-10 h-auto w-[230px] drop-shadow-[0_16px_28px_rgba(12,42,58,0.18)] sm:w-[260px]"
          />
        </div>
        <p className="mt-1 font-display text-sm font-semibold tracking-[0.18em] text-[#6b4bb5]/80 uppercase">
          Experience
        </p>
        <p className="mx-auto mt-3 max-w-[15rem] text-[0.95rem] font-semibold leading-relaxed text-ink/65">
          Escanea, interactúa y vive el parque de otra forma.
        </p>
      </header>

      {session ? (
        <Link
          href="/mi-cuenta"
          className="animate-pop relative z-10 mt-6 rounded-3xl bg-gradient-to-r from-[#ff8a3d] to-[#ff5c4d] p-4 text-center text-white shadow-lg transition hover:brightness-105"
        >
          <p className="font-display text-lg font-bold">Hola, {session.firstName}</p>
          <p className="text-sm font-semibold text-white/90">Ir a mi cuenta →</p>
        </Link>
      ) : (
        <Link
          href="/registro"
          className="animate-pop relative z-10 mt-6 rounded-3xl bg-white/85 p-4 text-center shadow-md ring-1 ring-white transition hover:-translate-y-0.5"
        >
          <p className="font-display text-lg font-bold text-ink">
            Crea tu cuenta Happy Jump
          </p>
          <p className="mt-1 text-sm font-semibold text-ink/60">
            Obtén promociones y beneficios exclusivos.
          </p>
        </Link>
      )}

      <nav className="relative z-10 mt-6 flex flex-col gap-3.5" aria-label="Menú principal">
        {items.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            className={`animate-pop stagger-${index + 1} group flex items-center gap-4 rounded-3xl bg-white/80 p-4 shadow-[0_10px_30px_rgba(12,42,58,0.08)] ring-1 ring-white/70 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(12,42,58,0.14)] active:scale-[0.98]`}
          >
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} font-display text-2xl text-white shadow-md transition group-hover:scale-105`}
              aria-hidden
            >
              {item.icon}
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block font-display text-lg font-semibold text-ink">
                {item.title}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-ink/55">
                {item.subtitle}
              </span>
            </span>
            <span className="font-display text-2xl text-sky-deep/50 transition group-hover:translate-x-1 group-hover:text-sky-deep">
              ›
            </span>
          </Link>
        ))}
      </nav>

      {!session ? (
        <p className="relative z-10 mt-5 text-center text-sm font-semibold text-ink/50">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="font-bold text-sky-deep">
            Inicia sesión
          </Link>
        </p>
      ) : null}

      <footer className="animate-pop stagger-5 relative z-10 mt-auto pt-10 text-center text-sm font-semibold text-ink/45">
        Una nueva forma de conectar Happy Jump con sus clientes.
      </footer>
    </main>
  );
}
