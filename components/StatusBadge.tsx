import type { PieceStatus } from "@/lib/content";

const LABELS: Record<PieceStatus, string | null> = {
  publicado: null,
  proximamente: "Próximamente",
  ejemplo: "Ejemplo",
};

export function StatusBadge({ status }: { status: PieceStatus }) {
  const label = LABELS[status];
  if (!label) return null;
  return <span className="badge">{label}</span>;
}
