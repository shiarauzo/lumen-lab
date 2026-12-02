export const site = {
  name: "Lumen Lab",
  tagline: "Tecnología y su efecto en la ciencia.",
  description:
    "Revista digital de divulgación científica para América Latina. Tecnología, investigación y una sección de noticias.",
  locale: "es-419",
  lang: "es",
} as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;

  return "http://localhost:3000";
}
