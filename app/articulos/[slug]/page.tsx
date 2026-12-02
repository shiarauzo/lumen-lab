import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialFrame } from "@/components/EditorialFrame";
import { PieceView } from "@/components/PieceView";
import { getPiece, listPieces } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return listPieces("articulos").map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/articulos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece("articulos", slug);
  if (!piece) return { title: "Artículo" };

  return {
    title: piece.title,
    description: piece.bajada || site.description,
    openGraph: {
      type: "article",
      locale: "es_419",
      title: piece.title,
      description: piece.bajada,
      publishedTime: piece.date,
    },
  };
}

export default async function ArticuloPage({
  params,
}: PageProps<"/articulos/[slug]">) {
  const { slug } = await params;
  const piece = getPiece("articulos", slug);
  if (!piece) notFound();

  return (
    <main id="contenido">
      <EditorialFrame>
        <PieceView piece={piece} />
      </EditorialFrame>
    </main>
  );
}
