import type { Metadata } from "next";
import { EditorialFrame } from "@/components/EditorialFrame";
import { EmptyState, PieceCard } from "@/components/PieceCard";
import { PageHead } from "@/components/PageHead";
import { listPieces } from "@/lib/content";

export const metadata: Metadata = {
  title: "Noticias",
  description: "Noticias de tecnología y ciencia en Lumen Lab.",
};

export default function NoticiasPage() {
  const pieces = listPieces("noticias");
  const publicados = pieces.filter((p) => p.status !== "ejemplo");
  const ejemplos = pieces.filter((p) => p.status === "ejemplo");

  return (
    <main id="contenido">
      <EditorialFrame compact>
        <PageHead
          kind="pagina"
          side="Noticias"
          title="Noticias"
          lines={["Noticias"]}
          dek="Notas cortas de tecnología y ciencia. Aún estamos armando esta sección."
        />

        <section className="section" aria-labelledby="publicadas">
          <h2 id="publicadas" className="section-title">
            Publicadas
          </h2>
          {publicados.length > 0 ? (
            <div className="piece-list">
              {publicados.map((piece) => (
                <PieceCard key={piece.slug} piece={piece} />
              ))}
            </div>
          ) : (
            <EmptyState>
              Todavía no hay noticias. Cuando salga la primera, aparece aquí y en
              el RSS.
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
