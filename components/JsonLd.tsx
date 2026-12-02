import { site, siteUrl } from "@/lib/site";
import type { Piece } from "@/lib/content";
import { hrefFor } from "@/lib/content";

export function WebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Periodical",
    name: site.name,
    description: site.description,
    inLanguage: "es",
    url: siteUrl(),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleJsonLd({ piece }: { piece: Piece }) {
  const data = {
    "@context": "https://schema.org",
    "@type": piece.kind === "noticias" ? "NewsArticle" : "Article",
    headline: piece.title,
    description: piece.bajada,
    datePublished: piece.date,
    inLanguage: "es",
    url: `${siteUrl()}${hrefFor(piece)}`,
    publisher: {
      "@type": "Organization",
      name: site.name,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
