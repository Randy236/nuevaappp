import { PageHeader } from "@/components/PageHeader";
import { SOCIAL_LINKS } from "@/lib/constants";

const networks = [
  {
    key: "tiktok",
    label: "TikTok",
    href: SOCIAL_LINKS.tiktok,
    accent: "from-[#111] to-[#333]",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: SOCIAL_LINKS.instagram,
    accent: "from-[#f58529] via-[#dd2a7b] to-[#8134af]",
  },
  {
    key: "facebook",
    label: "Facebook",
    href: SOCIAL_LINKS.facebook,
    accent: "from-[#1877f2] to-[#0d5bbc]",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: SOCIAL_LINKS.whatsapp,
    accent: "from-[#25d366] to-[#128c7e]",
  },
] as const;

export default function RedesPage() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg px-5 py-8">
      <PageHeader
        title="Redes sociales"
        subtitle="Síguenos y forma parte de la comunidad Happy Jump."
      />

      <div className="grid gap-3">
        {networks.map((net, i) => (
          <a
            key={net.key}
            href={net.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`animate-pop stagger-${i + 1} flex items-center justify-between rounded-3xl bg-gradient-to-r ${net.accent} px-5 py-5 text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110`}
          >
            <span className="font-display text-xl font-bold">{net.label}</span>
            <span className="text-2xl opacity-80">→</span>
          </a>
        ))}
      </div>
    </main>
  );
}
