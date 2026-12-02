import { EditorialFrame } from "@/components/EditorialFrame";
import { WebsiteJsonLd } from "@/components/JsonLd";
import { EmptyState, PieceCard } from "@/components/PieceCard";
import { PageHead } from "@/components/PageHead";
import { StaggerTitle } from "@/components/StaggerTitle";
import { featuredPiece, hrefFor, listPieces } from "@/lib/content";
import { site } from "@/lib/site";
import Link from "next/link";

export default function Home() {
  const featured = featuredPiece();
  const articulos = listPieces("articulos").filter((p) => p.slug !== featured?.slug);
  const noticias = listPieces("noticias").slice(0, 4);

  return (
    <main id="contenido" className="editorial-main">
      <WebsiteJsonLd />
      <EditorialFrame>
        {featured ? (
          <section>
            <PageHead
              kicker="En portada"
              kind={featured.kind}
              date={featured.date}
              status={featured.status}
              title={featured.title}
              lines={featured.titleLines}
              dek={featured.bajada || site.tagline}
              readingMinutes={featured.readingMinutes}
            />
            <p className="page-lead">
              <Link href={hrefFor(featured)}>Leer esta pieza</Link>
            </p>
          </section>
        ) : (
          <section>
            <StaggerTitle title={site.name} />
            <hr className="hairline" />
            <EmptyState>Todavía no hay un artículo destacado.</EmptyState>
          </section>
        )}

        <section className="section" aria-labelledby="articulos">
          <h2 id="articulos" className="section-title">
            Artículos
          </h2>
          {articulos.length > 0 ? (
            <div className="piece-list">
              {articulos.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          ) : (
            <EmptyState action={{ href: "/articulos", label: "Ver artículos" }}>
              El resto de la lista está en Artículos.
            </EmptyState>
          )}
        </section>

        <section className="section" aria-labelledby="noticias">
          <h2 id="noticias" className="section-title">
            Noticias
          </h2>
          {noticias.length > 0 ? (
            <div className="piece-list">
              {noticias.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          ) : (
            <EmptyState action={{ href: "/noticias", label: "Ver noticias" }}>
              Todavía no hay noticias publicadas.
            </EmptyState>
          )}
        </section>
      </EditorialFrame>
    </main>
  );
}
