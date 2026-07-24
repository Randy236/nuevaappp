"use client";

import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";

type Review = {
  id: string;
  clientName: string | null;
  attention: number;
  cleanliness: number;
  games: number;
  organization: number;
  comment: string | null;
  createdAt: string;
};

function Stars({ n }: { n: number }) {
  return (
    <span className="tracking-widest text-[#f5b700]">
      {"★".repeat(n)}
      <span className="text-white/20">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function ReviewManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      const data = await res.json();
      if (Array.isArray(data)) {
        setReviews(data);
        setLastUpdate(format(new Date(), "HH:mm:ss"));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, 4000);
    return () => clearInterval(id);
  }, [load]);

  if (loading) {
    return <p className="font-semibold text-white/60">Cargando reseñas...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-white/45">
          {lastUpdate
            ? `${reviews.length} reseñas · actualizado ${lastUpdate}`
            : "Esperando reseñas…"}
        </p>
        <button
          type="button"
          onClick={() => load()}
          className="rounded-xl bg-white/10 px-3 py-2 text-sm font-bold hover:bg-[#1cb5e0]"
        >
          Actualizar
        </button>
      </div>

      {reviews.length === 0 ? (
        <p className="rounded-2xl bg-white/10 p-4 font-semibold text-white/55">
          Aún no hay reseñas. Se actualiza solo cada 4 segundos.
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
                    {format(new Date(review.createdAt), "dd/MM/yyyy HH:mm")}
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
  );
}
