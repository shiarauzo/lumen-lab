import { allPieces, getPiece, hrefFor } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const base = siteUrl();
  const items = allPieces()
    .filter((piece) => piece.status !== "ejemplo")
    .map((meta) => {
      const full = getPiece(meta.kind, meta.slug);
      const link = `${base}${hrefFor(meta)}`;
      return `
        <item>
          <title>${escapeXml(meta.title)}</title>
          <link>${escapeXml(link)}</link>
          <guid>${escapeXml(link)}</guid>
          <pubDate>${new Date(`${meta.date}T00:00:00Z`).toUTCString()}</pubDate>
          <description>${escapeXml(meta.bajada || full?.body.slice(0, 280) || "")}</description>
        </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)}</title>
    <link>${escapeXml(base)}</link>
    <description>${escapeXml(site.description)}</description>
    <language>es</language>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
