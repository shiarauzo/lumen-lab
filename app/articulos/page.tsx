import type { Metadata } from "next";
import { EditorialFrame } from "@/components/EditorialFrame";
import { MetaRow } from "@/components/MetaRow";
import { EmptyState, PieceCard } from "@/components/PieceCard";
import { StaggerTitle } from "@/components/StaggerTitle";
import { listPieces } from "@/lib/content";

export const metadata: Metadata = {
  title: "Artículos",
  description: "Artículos de Lumen Lab sobre tecnología y su efecto en la ciencia.",
};

export default function ArticulosPage() {
  const pieces = listPieces("articulos");
  const proximos = pieces.filter((p) => p.status === "proximamente");
  const publicados = pieces.filter((p) => p.status === "publicado");
  const ejemplos = pieces.filter((p) => p.status === "ejemplo");

  return (
    <main id="contenido">
      <EditorialFrame compact>
        <MetaRow kind="pagina" side="Artículos" />
        <StaggerTitle title="Artículos" lines={["Artículos"]} />
        <hr className="hairline" />
        <p className="page-lead">
          Piezas largas sobre tecnología y cómo cambia el trabajo científico.
        </p>

        {proximos.length > 0 ? (
          <section className="section" aria-labelledby="proximos">
            <h2 id="proximos" className="section-title">
              Próximamente
            </h2>
            <div className="piece-list">
              {proximos.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          </section>
        ) : null}

        <section className="section" aria-labelledby="publicados">
          <h2 id="publicados" className="section-title">
            Publicados
          </h2>
          {publicados.length > 0 ? (
            <div className="piece-list">
              {publicados.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          ) : (
            <EmptyState>
              Todavía no hay artículos publicados. El primero sale el 27 de
              diciembre de 2026.
            </EmptyState>
          )}
        </section>

        {ejemplos.length > 0 ? (
          <section className="section" aria-labelledby="ejemplos">
            <h2 id="ejemplos" className="section-title">
              Ejemplos de formato
            </h2>
            <div className="piece-list">
              {ejemplos.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          </section>
        ) : null}
      </EditorialFrame>
    </main>
  );
}
