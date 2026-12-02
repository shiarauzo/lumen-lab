import { EditorialFrame } from "@/components/EditorialFrame";
import { EmptyState } from "@/components/PieceCard";
import { PageHead } from "@/components/PageHead";
import type { Section } from "@/lib/sections";

export function SectionPage({ section }: { section: Section }) {
  return (
    <main id="contenido">
      <EditorialFrame compact>
        <PageHead
          kind="pagina"
          side={section.short}
          title={section.label}
          dek={section.dek}
        />
        <EmptyState>Próximamente. Esta sección todavía no tiene piezas.</EmptyState>
      </EditorialFrame>
    </main>
  );
}
