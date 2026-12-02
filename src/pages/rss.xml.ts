import rss from "@astrojs/rss";
import { coleccion } from "../lib/colecciones";
import type { APIContext } from "astro";
import { site } from "../data/edicion";

export async function GET(context: APIContext) {
  const articulos = (await coleccion("articulos")).filter(({ data }) => data.estado === "publicado");
  const noticias = (await coleccion("noticias")).filter(({ data }) => data.estado === "publicado");
  const items = [...articulos, ...noticias].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: site.name,
    description: site.bajada,
    site: context.site ?? site.url,
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: `<language>es</language><atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>`,
    items: items.map((item) => ({
      title: item.data.title,
      description: item.data.dek,
      pubDate: item.data.date,
      link: item.collection === "noticias" ? `/noticias/${item.id}/` : `/articulos/${item.id}/`,
    })),
  });
}
