import { SupportLink } from "@/components/ContactLinks";
import { SlitFigure, VideoSlot } from "@/components/Figures";
import { ArticleJsonLd } from "@/components/JsonLd";
import { Mdx } from "@/components/Mdx";
import { PageHead } from "@/components/PageHead";
import { PagedReader } from "@/components/PagedReader";
import { Sources } from "@/components/Sources";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import type { Piece } from "@/lib/content";
import { splitBody } from "@/lib/markdown";

export function PieceView({ piece }: { piece: Piece }) {
  const blocks = splitBody(piece.body);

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
      <div className="piece-tools">
        <ViewSwitcher />
      </div>
      <PagedReader>
        {piece.cover === "slit" ? (
          <SlitFigure caption="Figura de ejemplo: un haz, una rendija y una pantalla." />
        ) : null}
        {piece.video ? <VideoSlot caption={piece.videoCaption} /> : null}
        {blocks.map((block, index) => (
          <div key={index} className="prose">
            <Mdx source={block} />
          </div>
        ))}
        <Sources sources={piece.sources} />
        <p className="piece-support">
          <SupportLink />
        </p>
      </PagedReader>
    </article>
  );
}
