import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import type { PieceMeta } from "@/lib/content";
import { hrefFor } from "@/lib/content";
import { formatDate, readingLabel } from "@/lib/format";

export function PieceCard({
  piece,
  featured = false,
}: {
  piece: PieceMeta;
  featured?: boolean;
}) {
  const href = hrefFor(piece);
  const TitleTag = featured ? "h2" : "h3";

  return (
    <article className={featured ? "piece-card featured" : "piece-card"}>
      <StatusBadge status={piece.status} />
      <TitleTag className="piece-title">
        <Link href={href}>{piece.title}</Link>
      </TitleTag>
      {piece.bajada ? <p className="piece-bajada">{piece.bajada}</p> : null}
      <p className="piece-meta">
        <time dateTime={piece.date}>{formatDate(piece.date)}</time>
        {piece.kind === "articulos" ? (
          <span>{readingLabel(piece.readingMinutes)}</span>
        ) : null}
      </p>
    </article>
  );
}

export function EmptyState({
  children,
  action,
}: {
  children: string;
  action?: { href: string; label: string };
}) {
  return (
    <p className="empty">
      {children}
      {action ? (
        <>
          {" "}
          <a href={action.href}>{action.label}</a>
        </>
      ) : null}
    </p>
  );
}
