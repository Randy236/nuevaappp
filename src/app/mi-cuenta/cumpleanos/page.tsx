import { redirect } from "next/navigation";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { getUserSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";
import { addBirthdayAction, removeBirthdayAction } from "./actions";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ ok?: string; error?: string }>;
};

export default async function CumpleanosPage({ searchParams }: Props) {
  const session = await getUserSession();
  if (!session) redirect("/login");

  const params = await searchParams;
  const children = await prisma.child.findMany({
    where: { userId: session.userId },
    orderBy: { birthday: "asc" },
  });

  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Cumpleaños"
        subtitle="Registra fechas para recordatorios y promociones."
        backHref="/mi-cuenta"
      />

      <form
        action={addBirthdayAction}
        className="mb-6 space-y-3 rounded-3xl bg-white/85 p-5 shadow-md ring-1 ring-white"
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Nombre</span>
          <input
            name="name"
            required
            placeholder="Mateo"
            className="w-full rounded-2xl bg-mist/70 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:bg-white focus:ring-sky"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-ink/70">Fecha</span>
          <input
            name="birthday"
            type="date"
            required
            className="w-full rounded-2xl bg-mist/70 px-4 py-3.5 font-semibold outline-none ring-2 ring-transparent focus:bg-white focus:ring-sky"
          />
        </label>

        {params.error ? (
          <p className="rounded-xl bg-coral/10 px-3 py-2 text-sm font-bold text-coral">
            {decodeURIComponent(params.error)}
          </p>
        ) : null}
        {params.ok === "1" ? (
          <p className="rounded-xl bg-[#3cb371]/15 px-3 py-2 text-sm font-bold text-[#2f9e5d]">
            Cumpleaños guardado
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-r from-[#7ed957] to-[#3cb371] py-3.5 font-display text-lg font-bold text-white"
        >
          Registrar cumpleaños
        </button>
      </form>

      <div className="space-y-3">
        {children.length === 0 ? (
          <p className="rounded-3xl bg-white/80 p-5 text-center font-semibold text-ink/55">
            Todavía no hay cumpleaños registrados.
          </p>
        ) : (
          children.map((child) => (
            <article
              key={child.id}
              className="flex items-center justify-between gap-3 rounded-3xl bg-white/85 p-4 shadow-md ring-1 ring-white"
            >
              <div>
                <p className="font-display text-lg font-bold text-ink">{child.name}</p>
                <p className="text-sm font-semibold text-ink/55">
                  {format(child.birthday, "d 'de' MMMM", { locale: es })}
                </p>
              </div>
              <form action={removeBirthdayAction}>
                <input type="hidden" name="id" value={child.id} />
                <button
                  type="submit"
                  className="rounded-xl bg-ink/5 px-3 py-2 text-sm font-bold text-coral"
                >
                  Quitar
                </button>
              </form>
            </article>
          ))
        )}
      </div>
    </main>
  );
}
