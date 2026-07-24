export const SOCIAL_LINKS = {
  tiktok: "https://www.tiktok.com/@happyjump",
  instagram: "https://www.instagram.com/happyjump",
  facebook: "https://www.facebook.com/happyjump",
  whatsapp: "https://wa.me/51999999999",
} as const;

export const APP_NAME = "Happy Jump Experience";

/** Beneficios por puntos (fidelización) */
export const POINT_REWARDS = [
  { points: 20, title: "30 minutos gratis", description: "Canjea 20 puntos por media hora extra." },
  { points: 50, title: "Bebida de cortesía", description: "Canjea 50 puntos por una bebida." },
  { points: 100, title: "30 minutos gratis extra", description: "Canjea 100 puntos por 30 minutos gratis." },
  { points: 200, title: "Descuento especial", description: "Canjea 200 puntos por un descuento especial." },
] as const;

export const POINTS_PER_VISIT = 10;
