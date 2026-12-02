import type { ReactNode } from "react";
import { VizPanel } from "@/components/VizPanel";

export function EditorialFrame({
  children,
  compact = false,
}: {
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "editorial-frame compact" : "editorial-frame"}>
      <VizPanel variant={compact ? "contour" : "field"} />
      <div className="editorial-pane">{children}</div>
    </div>
  );
}
