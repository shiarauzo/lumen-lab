import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialFrame } from "@/components/EditorialFrame";
import { PieceView } from "@/components/PieceView";
import { getPiece, listPieces } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return listPieces("noticias").map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/noticias/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece("noticias", slug);
  if (!piece) return { title: "Noticia" };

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

export default async function NoticiaPage({
  params,
}: PageProps<"/noticias/[slug]">) {
  const { slug } = await params;
  const piece = getPiece("noticias", slug);
  if (!piece) notFound();

  return (
    <main id="contenido">
      <EditorialFrame>
        <PieceView piece={piece} />
      </EditorialFrame>
    </main>
  );
}
