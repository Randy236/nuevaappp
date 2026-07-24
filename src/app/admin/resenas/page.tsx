import { format } from "date-fns";
import { AdminShell } from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function Stars({ n }: { n: number }) {
  return (
    <span className="tracking-widest text-[#f5b700]">
      {"★".repeat(n)}
      <span className="text-white/20">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export default async function AdminResenasPage() {
  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell title="Gestión de reseñas">
      <h1 className="font-display text-3xl font-bold">Reseñas</h1>
      <p className="mt-1 font-semibold text-white/55">
        Opiniones de clientes desde el QR · {reviews.length} total
      </p>
      <p className="mt-2 text-sm font-semibold text-white/40">
        Actualiza la página para ver nuevas reseñas.
      </p>

      <div className="mt-6 space-y-3">
        {reviews.length === 0 ? (
          <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
            Aún no hay reseñas.
          </p>
        ) : (
          reviews.map((review) => {
            const avg =
              (review.attention +
                review.cleanliness +
                review.games +
                review.organization) /
              4;
            return (
              <article
                key={review.id}
                className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-bold">
                      {review.clientName || "Anónimo"}
                    </p>
                    <p className="text-sm font-semibold text-white/45">
                      {format(review.createdAt, "dd/MM/yyyy HH:mm")}
                    </p>
                  </div>
                  <p className="font-display text-xl font-bold text-[#b8e63b]">
                    {avg.toFixed(1)} ★
                  </p>
                </div>
                <div className="mt-3 grid gap-1 text-sm font-semibold sm:grid-cols-2">
                  <p>
                    Atención: <Stars n={review.attention} />
                  </p>
                  <p>
                    Limpieza: <Stars n={review.cleanliness} />
                  </p>
                  <p>
                    Juegos: <Stars n={review.games} />
                  </p>
                  <p>
                    Organización: <Stars n={review.organization} />
                  </p>
                </div>
                {review.comment ? (
                  <p className="mt-3 rounded-2xl bg-black/20 p-3 font-semibold leading-relaxed text-white/80">
                    “{review.comment}”
                  </p>
                ) : null}
              </article>
            );
          })
        )}
      </div>
    </AdminShell>
  );
}
