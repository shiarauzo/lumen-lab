"use client";

import {
  Children,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useView } from "@/components/ViewSwitcher";

function packHeights(heights: number[], maxH: number): number[][] {
  const pages: number[][] = [];
  let current: number[] = [];
  let used = 0;
  heights.forEach((height, index) => {
    const gap = current.length > 0 ? 12 : 0;
    if (current.length > 0 && used + gap + height > maxH) {
      pages.push(current);
      current = [index];
      used = height;
    } else {
      current.push(index);
      used += gap + height;
    }
  });
  if (current.length > 0) pages.push(current);
  return pages.length > 0 ? pages : [[0]];
}

function samePack(a: number[][], b: number[][]) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PagedReader({ children }: { children: ReactNode }) {
  const view = useView();
  const items = Children.toArray(children);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number; id: number } | null>(null);
  const [pages, setPages] = useState<number[][]>([items.map((_, i) => i)]);
  const [index, setIndex] = useState(0);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const maxH = viewport.clientHeight;
    if (maxH < 80) return;
    const heights = [...track.querySelectorAll<HTMLElement>(":scope > .pager-sheet > .pager-block")].map(
      (node) => node.getBoundingClientRect().height,
    );
    if (heights.length === 0) return;
    const packed = packHeights(heights, maxH);
    setPages((current) => (samePack(current, packed) ? current : packed));
    setIndex((current) => Math.min(current, packed.length - 1));
  }, []);

  useLayoutEffect(() => {
    if (view !== "paginas") return;
    measure();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [view, measure, items.length]);

  const maxIndex = Math.max(0, pages.length - 1);
  const go = useCallback(
    (next: number) => {
      setIndex(Math.max(0, Math.min(maxIndex, next)));
    },
    [maxIndex],
  );

  useEffect(() => {
    if (view !== "paginas") return;
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, go, index]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    pointer.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = pointer.current;
    pointer.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) go(index + 1);
    else go(index - 1);
  }

  if (view !== "paginas") {
    return <div className="pager-web">{children}</div>;
  }

  return (
    <div className="pager">
      <div className="pager-controls" role="navigation" aria-label="Páginas del artículo">
        <button
          type="button"
          className="pager-btn pressable"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Página anterior"
        >
          Anterior
        </button>
        <p className="pager-status" aria-live="polite">
          {index + 1} / {pages.length}
        </p>
        <button
          type="button"
          className="pager-btn pressable"
          onClick={() => go(index + 1)}
          disabled={index === maxIndex}
          aria-label="Página siguiente"
        >
          Siguiente
        </button>
      </div>
      <div
        ref={viewportRef}
        className="pager-viewport"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={(event) => {
          pointer.current = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
        }}
      >
        <div
          ref={trackRef}
          className="pager-track"
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        >
          {pages.map((group, pageIndex) => (
            <div key={pageIndex} className="pager-sheet">
              {group.map((itemIndex) => (
                <div key={itemIndex} className="pager-block">
                  {items[itemIndex]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
