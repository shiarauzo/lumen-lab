import type { MetadataRoute } from "next";
import { allPieces, hrefFor } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now },
    { url: `${base}/articulos`, lastModified: now },
    { url: `${base}/noticias`, lastModified: now },
    { url: `${base}/explicado`, lastModified: now },
    { url: `${base}/camino`, lastModified: now },
    { url: `${base}/voces`, lastModified: now },
    { url: `${base}/laboratorio`, lastModified: now },
    { url: `${base}/acerca`, lastModified: now },
  ];

  const pieces = allPieces()
    .filter((piece) => piece.status !== "ejemplo")
    .map((piece) => ({
      url: `${base}${hrefFor(piece)}`,
      lastModified: piece.date,
    }));

  return [...pages, ...pieces];
}
