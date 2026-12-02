import { SupportLink } from "@/components/ContactLinks";
import { SlitFigure, VideoSlot } from "@/components/Figures";
import { ArticleJsonLd } from "@/components/JsonLd";
import { Mdx } from "@/components/Mdx";
import { PageHead } from "@/components/PageHead";
import { Sources } from "@/components/Sources";
import type { Piece } from "@/lib/content";

export function PieceView({ piece }: { piece: Piece }) {
  return (
    <article className="piece-view">
      <ArticleJsonLd piece={piece} />
      <PageHead
        kind={piece.kind}
        date={piece.date}
        status={piece.status}
        title={piece.title}
        lines={piece.titleLines}
        dek={piece.bajada}
        readingMinutes={piece.readingMinutes}
      />
      {piece.cover === "slit" ? (
        <SlitFigure caption="Figura de ejemplo: un haz, una rendija y una pantalla." />
      ) : null}
      {piece.video ? <VideoSlot caption={piece.videoCaption} /> : null}
      <div className="prose">
        <Mdx source={piece.body} />
      </div>
      <Sources sources={piece.sources} />
      <p className="piece-support">
        <SupportLink />
      </p>
    </article>
  );
}
