import Link from "next/link";

type Props = {
  title: string;
  subtitle?: string;
  backHref?: string;
};

export function PageHeader({ title, subtitle, backHref = "/" }: Props) {
  return (
    <header className="mb-6">
      <Link
        href={backHref}
        className="mb-4 inline-flex items-center gap-1 text-sm font-bold text-sky-deep transition hover:text-ink"
      >
        ← Volver
      </Link>
      <h1 className="font-display text-3xl font-bold text-ink">{title}</h1>
      {subtitle ? (
        <p className="mt-2 text-base font-semibold text-ink/60">{subtitle}</p>
      ) : null}
    </header>
  );
}
