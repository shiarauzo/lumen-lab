"use client";

import { useCallback, useSyncExternalStore } from "react";
import { ChipSwitch } from "@/components/ChipSwitch";
import {
  applyView,
  readView,
  subscribeView,
  VIEWS,
  type ViewMode,
} from "@/lib/view-store";

export function useView(): ViewMode {
  return useSyncExternalStore(subscribeView, readView, () => "web" as ViewMode);
}

export function ViewSwitcher() {
  const view = useView();
  const onSelect = useCallback((next: string) => {
    applyView(next as ViewMode);
  }, []);

  return (
    <ChipSwitch
      label="Vista de lectura"
      value={view}
      options={VIEWS}
      onChange={onSelect}
    />
  );
}
