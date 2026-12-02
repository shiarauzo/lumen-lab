import { MetaRow } from "@/components/MetaRow";
import { StaggerTitle } from "@/components/StaggerTitle";
import type { PieceStatus } from "@/lib/content";
import { readingLabel } from "@/lib/format";

export function PageHead({
  title,
  lines,
  kind,
  date,
  status,
  side,
  dek,
  kicker,
  readingMinutes,
}: {
  title: string;
  lines?: string[];
  kind: "articulos" | "noticias" | "pagina";
  date?: string;
  status?: PieceStatus;
  side?: string;
  dek?: string;
  kicker?: string;
  readingMinutes?: number;
}) {
  return (
    <header className="page-head">
      {kicker ? <p className="page-kicker">{kicker}</p> : null}
      <MetaRow kind={kind} date={date} status={status} side={side} />
      <StaggerTitle title={title} lines={lines} />
      {dek ? <p className="standfirst">{dek}</p> : null}
      {readingMinutes != null ? (
        <p className="reading-time">{readingLabel(readingMinutes)}</p>
      ) : null}
      <hr className="hairline" />
    </header>
  );
}
