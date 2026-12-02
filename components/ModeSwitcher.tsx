"use client";

import { useCallback, useSyncExternalStore } from "react";

export const MODES = [
  { id: "light", label: "Claro" },
  { id: "dark", label: "Oscuro" },
  { id: "lectura", label: "Lectura" },
] as const;

export type Mode = (typeof MODES)[number]["id"];

const MODE_EVENT = "lumen-mode";

function readMode(): Mode {
  if (typeof document === "undefined") return "light";
  const value = document.documentElement.getAttribute("data-mode");
  if (value === "dark" || value === "light" || value === "lectura") return value;
  return "light";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(MODE_EVENT, onStoreChange);
  return () => window.removeEventListener(MODE_EVENT, onStoreChange);
}

export function applyMode(mode: Mode) {
  document.documentElement.setAttribute("data-mode", mode);
  try {
    localStorage.setItem("lumen-mode", mode);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(MODE_EVENT));
}

export function ModeSwitcher() {
  const mode = useSyncExternalStore(subscribe, readMode, () => "light" as Mode);
  const onSelect = useCallback((next: Mode) => {
    applyMode(next);
  }, []);

  return (
    <div className="mode-switch" role="radiogroup" aria-label="Apariencia" suppressHydrationWarning>
      {MODES.map((item) => (
        <button
          key={item.id}
          type="button"
          role="radio"
          className="pressable"
          aria-checked={mode === item.id}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
