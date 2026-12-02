import type { PieceStatus } from "@/lib/content";
import { formatMetaDate, kindLabel } from "@/lib/format";
import { site } from "@/lib/site";

const STATUS: Record<PieceStatus, string | null> = {
  publicado: null,
  proximamente: "Próximamente",
  ejemplo: "Ejemplo",
};

export function MetaRow({
  kind,
  date,
  status,
  side = site.name,
}: {
  kind: "articulos" | "noticias" | "pagina";
  date?: string;
  status?: PieceStatus;
  side?: string;
}) {
  const bits = [kindLabel(kind)];
  if (status && STATUS[status]) bits.push(STATUS[status] as string);
  if (date) bits.push(formatMetaDate(date));

  return (
    <p className="meta-row">
      <span>
        {bits.map((bit, index) => (
          <span key={bit}>
            {index > 0 ? " / " : null}
            {date && bit === formatMetaDate(date) ? (
              <time dateTime={date}>{bit}</time>
            ) : (
              bit
            )}
          </span>
        ))}
      </span>
      <span>{side}</span>
    </p>
  );
}
