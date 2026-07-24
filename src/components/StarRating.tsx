import { Fragment } from "react";

/** Estrellas nativas: funcionan sin JavaScript (importante en celular). */
export function StarRating({ name, label }: { name: string; label: string }) {
  // Orden 5→1 + CSS row-reverse = se ven 1→5 y se llenan al tocar
  const values = [5, 4, 3, 2, 1] as const;

  return (
    <div className="hj-rate">
      <p className="hj-rate__title">{label}</p>
      <div className="hj-rate__stars" role="group" aria-label={label}>
        {values.map((n) => (
          <Fragment key={n}>
            <input
              className="hj-rate__input"
              type="radio"
              id={`${name}-${n}`}
              name={name}
              value={n}
              required={n === 5}
            />
            <label className="hj-rate__label" htmlFor={`${name}-${n}`}>
              ★
            </label>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
