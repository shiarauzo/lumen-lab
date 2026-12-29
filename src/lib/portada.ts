import { coleccion } from "./colecciones";
import { minutosLectura } from "./lectura";

export type PiezaPortada = {
  id: string;
  href: string;
  title: string;
  dek: string;
  date: Date;
  categoria: "Artículo" | "Noticia";
  figura?: string;
  minutos: number | null;
  destacado?: boolean;
};

export function figuraDeCuerpo(body: string | undefined) {
  if (!body) return undefined;
  const m = body.match(/!\[[^\]]*\]\((\/figuras\/[^)\s]+)/);
  return m?.[1];
}

const SECUNDARIAS = ["como-leer-un-paper", "noticia-microscopio-ia"];

export async function piezasPortada() {
  const articulos = (await coleccion("articulos")).filter((p) => p.data.estado === "publicado");
  const noticias = (await coleccion("noticias")).filter((p) => p.data.estado === "publicado");

  const items: PiezaPortada[] = [
    ...articulos.map((p) => ({
      id: p.id,
      href: `/articulos/${p.id}/`,
      title: p.data.title,
      dek: p.data.dek,
      date: p.data.date,
      categoria: "Artículo" as const,
      figura: figuraDeCuerpo(p.body),
      minutos: minutosLectura(p.body ?? ""),
      destacado: p.data.destacado,
    })),
    ...noticias.map((p) => ({
      id: p.id,
      href: `/noticias/${p.id}/`,
      title: p.data.title,
      dek: p.data.dek,
      date: p.data.date,
      categoria: "Noticia" as const,
      figura: figuraDeCuerpo(p.body),
      minutos: minutosLectura(p.body ?? ""),
    })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());

  const destacado = items.find((i) => i.destacado) ?? items[0];
  const resto = destacado ? items.filter((i) => i.id !== destacado.id) : items;
  const secundarias: PiezaPortada[] = [];
  for (const id of SECUNDARIAS) {
    const hit = resto.find((i) => i.id === id);
    if (hit) secundarias.push(hit);
  }
  for (const i of resto) {
    if (secundarias.length >= 2) break;
    if (!secundarias.some((s) => s.id === i.id)) secundarias.push(i);
  }

  return {
    destacado,
    secundarias: secundarias.slice(0, 2),
    titulares: items,
    lista: items,
  };
}
