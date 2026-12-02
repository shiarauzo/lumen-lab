import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const pieza = {
  title: z.string(),
  dek: z.string(),
  titleHighlight: z.string().optional(),
  date: z.coerce.date(),
  edicion: z.number().default(1),
  estado: z.enum(["anunciado", "publicado", "ejemplo"]),
  autor: z.string().default("Lumen Lab"),
  etiquetas: z.array(z.string()).default([]),
  fuentes: z
    .array(z.object({ nombre: z.string(), url: z.string().optional() }))
    .optional(),
  semillaArte: z.string().optional(),
};

const articulos = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articulos" }),
  schema: z.object(pieza),
});

const noticias = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/noticias" }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    date: z.coerce.date(),
    edicion: z.number().default(1),
    estado: z.enum(["anunciado", "publicado", "ejemplo"]),
    autor: z.string().default("Lumen Lab"),
    etiquetas: z.array(z.string()).default([]),
    fuente: z.object({ nombre: z.string(), url: z.string() }),
    semillaArte: z.string().optional(),
  }),
});

const formato = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/formato" }),
  schema: z.object({
    ...pieza,
    fuente: z.object({ nombre: z.string(), url: z.string() }).optional(),
  }),
});

export const collections = { articulos, noticias, formato };
