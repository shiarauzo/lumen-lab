import type { APIRoute } from "astro";
import { coleccion } from "../../lib/colecciones";
import { renderOg } from "../../lib/og";
import { site } from "../../data/edicion";

export async function getStaticPaths() {
  const articulos = await coleccion("articulos");
  const noticias = await coleccion("noticias");
  const formato = await coleccion("formato");
  const paths = [
    { params: { slug: "default" } },
    ...articulos.map((p) => ({ params: { slug: `articulos/${p.id}` } })),
    ...noticias.map((p) => ({ params: { slug: `noticias/${p.id}` } })),
    ...formato.map((p) => ({ params: { slug: `formato/${p.id}` } })),
  ];
  return paths;
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug ?? "default";
  let title = site.name;
  let seed = "default";
  if (slug !== "default") {
    const [kind, id] = slug.split("/");
    const collections = {
      articulos: await coleccion("articulos"),
      noticias: await coleccion("noticias"),
      formato: await coleccion("formato"),
    } as const;
    const list = collections[kind as keyof typeof collections] ?? [];
    const entry = list.find((item) => item.id === id);
    if (entry) {
      title = entry.data.title;
      seed = entry.data.semillaArte ?? entry.id;
    }
  }
  const png = await renderOg({ title, seed });
  return new Response(png, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
