export const SECTIONS = [
  {
    href: "/articulos",
    short: "Artículos",
    label: "Artículos",
    dek: "Piezas largas sobre tecnología y cómo cambia el trabajo científico.",
    upcoming: false,
  },
  {
    href: "/noticias",
    short: "Noticias",
    label: "Noticias",
    dek: "Notas cortas de tecnología y ciencia.",
    upcoming: false,
  },
  {
    href: "/explicado",
    short: "Explicado",
    label: "Explicado",
    dek: "Un concepto técnico en una página, para quien empieza en investigación.",
    upcoming: true,
  },
  {
    href: "/camino",
    short: "Camino",
    label: "Camino a la investigación",
    dek: "Guías de maestrías, becas, papers y escritura, pensadas para Perú, Colombia, Chile y América Latina.",
    upcoming: true,
  },
  {
    href: "/voces",
    short: "Voces",
    label: "Voces de la región",
    dek: "Entrevistas y perfiles de gente que investiga en la región.",
    upcoming: true,
  },
  {
    href: "/laboratorio",
    short: "Lab",
    label: "Laboratorio",
    dek: "Demos visuales en 3D, AR, VR e interactivos.",
    upcoming: true,
  },
] as const;

export type Section = (typeof SECTIONS)[number];
