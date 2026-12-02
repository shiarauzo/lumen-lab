import { SlitFigure, VideoSlot } from "@/components/Figures";
import { ArticleJsonLd } from "@/components/JsonLd";
import { Mdx } from "@/components/Mdx";
import { MetaRow } from "@/components/MetaRow";
import { Sources } from "@/components/Sources";
import { StaggerTitle } from "@/components/StaggerTitle";
import type { Piece } from "@/lib/content";
import { readingLabel } from "@/lib/format";

export function PieceView({ piece }: { piece: Piece }) {
  return (
    <article className="piece-view">
      <ArticleJsonLd piece={piece} />
      {piece.bajada ? <p className="standfirst">{piece.bajada}</p> : null}
      <MetaRow kind={piece.kind} date={piece.date} status={piece.status} />
      <StaggerTitle title={piece.title} lines={piece.titleLines} />
      <p className="reading-time">{readingLabel(piece.readingMinutes)}</p>
      <hr className="hairline" />
      {piece.cover === "slit" ? (
        <SlitFigure caption="Figura de ejemplo: un haz, una rendija y una pantalla." />
      ) : null}
      {piece.video ? <VideoSlot caption={piece.videoCaption} /> : null}
      <div className="prose">
        <Mdx source={piece.body} />
      </div>
      <Sources sources={piece.sources} />
    </article>
  );
}
