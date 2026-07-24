import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession, clearSessionCookie } from "@/lib/auth";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/escanear", label: "Escanear" },
  { href: "/admin/canciones", label: "Canciones" },
  { href: "/admin/resenas", label: "Reseñas" },
  { href: "/admin/eventos", label: "Eventos" },
  { href: "/admin/clientes", label: "Clientes" },
  { href: "/admin/promociones", label: "Promociones" },
];

async function logoutAction() {
  "use server";
  await clearSessionCookie();
  redirect("/admin/login");
}

export async function AdminShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0c2a3a]/95 px-4 py-4 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-mark.png"
              alt="Happy Jump"
              width={72}
              height={52}
              className="h-11 w-auto object-contain"
            />
            <div>
              <p className="font-display text-xl font-bold text-white">Happy Jump</p>
              <p className="text-sm font-semibold text-white/55">{title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-semibold text-white/60 sm:inline">
              {session.name}
            </span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-white/80 hover:bg-[#ff5c4d] hover:text-white"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-bold text-white/85 transition hover:bg-[#1cb5e0] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="px-4 py-6">{children}</div>
    </>
  );
}
