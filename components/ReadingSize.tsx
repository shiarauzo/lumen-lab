"use client";

import { useSyncExternalStore } from "react";

const SCALES = [
  { id: "1", label: "A", aria: "Texto pequeño" },
  { id: "1.125", label: "A", aria: "Texto mediano" },
  { id: "1.25", label: "A", aria: "Texto grande" },
] as const;

const SCALE_EVENT = "lumen-read-scale";

function readScale(): string {
  if (typeof document === "undefined") return "1";
  const stored =
    getComputedStyle(document.documentElement).getPropertyValue("--read-scale").trim() || "1";
  if (stored === "1" || stored === "1.125" || stored === "1.25") return stored;
  return "1";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(SCALE_EVENT, onStoreChange);
  return () => window.removeEventListener(SCALE_EVENT, onStoreChange);
}

function applyScale(scale: string) {
  document.documentElement.style.setProperty("--read-scale", scale);
  try {
    localStorage.setItem("lumen-read-scale", scale);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(SCALE_EVENT));
}

export function ReadingSize() {
  const scale = useSyncExternalStore(subscribe, readScale, () => "1");

  return (
    <div className="read-size chrome-lectura" role="group" aria-label="Tamaño del texto">
      {SCALES.map((item, index) => (
        <button
          key={item.id}
          type="button"
          className="pressable"
          aria-label={item.aria}
          aria-pressed={scale === item.id}
          onClick={() => applyScale(item.id)}
          style={{ fontSize: `${0.85 + index * 0.2}rem` }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
