const root = document.documentElement;
const libro = document.querySelector<HTMLElement>(".libro");
const escena = document.querySelector<HTMLElement>(".libro-escena");
const frente = document.querySelector<HTMLElement>(".libro-hoja--frente");
const atras = document.querySelector<HTMLElement>(".libro-hoja--atras");
const colFrente = document.querySelector<HTMLElement>(".libro-hoja--frente .libro-col");
const zonaIzq = document.querySelector<HTMLButtonElement>(".libro-zona--izq");
const zonaDer = document.querySelector<HTMLButtonElement>(".libro-zona--der");
const toggle = document.getElementById("btn-paginas");
const statusEls = [
  document.getElementById("pager-status"),
  document.querySelector<HTMLElement>(".leer-progreso"),
].filter(Boolean) as HTMLElement[];

if (libro && escena && frente && atras && colFrente) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const DUR = 420;
  const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";
  const THRESH = 12;
  const COMMIT = 0.28;
  const VELOCITY = 0.11;

  let colAtras: HTMLElement | null = atras.querySelector(".libro-col");
  if (!colAtras) {
    colAtras = colFrente.cloneNode(true) as HTMLElement;
    atras.appendChild(colAtras);
  }

  let page = 0;
  let busy = false;
  let dragging = false;
  let didDrag = false;
  let startX = 0;
  let startY = 0;
  let startT = 0;
  let lastX = 0;
  let lastT = 0;
  let dir = 0;
  let pointerId: number | null = null;
  let flipAnim: Animation | null = null;

  function pageWidth(el: HTMLElement = colFrente) {
    return Math.max(1, Math.round(el.clientWidth));
  }

  function layout(el: HTMLElement, i: number) {
    const w = pageWidth(el);
    el.style.columnWidth = `${w}px`;
    el.scrollLeft = i * w;
  }

  function measure() {
    layout(colFrente, page);
    if (colAtras) layout(colAtras, page);
  }

  function count() {
    measure();
    const w = pageWidth();
    return Math.max(1, Math.round(colFrente.scrollWidth / w));
  }

  function clampPage(i: number) {
    return Math.min(count() - 1, Math.max(0, i));
  }

  function syncScroll() {
    layout(colFrente, page);
    if (colAtras) layout(colAtras, page);
  }

  function paint() {
    const on = root.hasAttribute("data-paginas");
    const n = count();
    page = clampPage(page);
    const label = on ? `${page + 1} / ${n}` : "";
    for (const el of statusEls) {
      el.hidden = !on;
      el.textContent = label;
    }
    if (toggle) toggle.textContent = on ? "Ver todo seguido" : "Pasar páginas";
    if (zonaIzq) zonaIzq.disabled = !on || page === 0;
    if (zonaDer) zonaDer.disabled = !on || page >= n - 1;
    zonaIzq?.setAttribute("aria-disabled", String(!on || page === 0));
    zonaDer?.setAttribute("aria-disabled", String(!on || page >= n - 1));
  }

  function resetSheet() {
    frente.style.transform = "";
    frente.style.boxShadow = "";
    frente.style.opacity = "";
    frente.style.zIndex = "";
    atras.style.opacity = "";
    syncScroll();
  }

  function originFor(d: number) {
    frente.style.transformOrigin = d > 0 ? "left center" : "right center";
  }

  function angle(d: number, p: number) {
    return d > 0 ? -90 * p : 90 * p;
  }

  function applyPose(d: number, p: number) {
    const a = angle(d, p);
    frente.style.transform = `rotateY(${a}deg)`;
    const ink = getComputedStyle(root).getPropertyValue("--ink").trim() || "#111110";
    const spread = 8 + p * 28;
    const x = (d > 0 ? -1 : 1) * (6 + p * 16);
    frente.style.boxShadow = `${x}px 0 ${spread}px color-mix(in srgb, ${ink} ${18 + p * 28}%, transparent)`;
    if (reduce.matches) {
      frente.style.opacity = String(1 - p);
    }
  }

  function prepare(d: number) {
    const next = clampPage(page + d);
    layout(colFrente, page);
    if (colAtras) layout(colAtras, next);
    originFor(d);
    frente.style.willChange = "transform, opacity";
  }

  function stopAnim() {
    if (flipAnim) {
      flipAnim.cancel();
      flipAnim = null;
    }
  }

  function finishTo(next: number) {
    page = clampPage(next);
    frente.style.willChange = "";
    resetSheet();
    busy = false;
    paint();
  }

  function animateTo(d: number, from: number, to: number, commit: boolean) {
    stopAnim();
    busy = true;
    const duration = reduce.matches ? 180 : DUR;
    const start = Math.max(0, Math.min(1, from));
    const end = Math.max(0, Math.min(1, to));
    if (reduce.matches) {
      flipAnim = frente.animate(
        [
          { opacity: String(1 - start) },
          { opacity: String(1 - end) },
        ],
        { duration, easing: EASE, fill: "forwards" },
      );
    } else {
      flipAnim = frente.animate(
        [
          { transform: `rotateY(${angle(d, start)}deg)` },
          { transform: `rotateY(${angle(d, end)}deg)` },
        ],
        { duration, easing: EASE, fill: "forwards" },
      );
    }
    flipAnim.onfinish = () => {
      flipAnim = null;
      finishTo(commit ? page + d : page);
    };
  }

  function go(d: number) {
    if (!root.hasAttribute("data-paginas")) return;
    if (busy || dragging) return;
    const next = page + d;
    if (next < 0 || next >= count()) return;
    prepare(d);
    animateTo(d, 0, 1, true);
  }

  function setOn(on: boolean) {
    if (on) root.setAttribute("data-paginas", "");
    else root.removeAttribute("data-paginas");
    try {
      localStorage.setItem("paginas", on ? "1" : "0");
    } catch {
      /* private */
    }
    page = 0;
    resetSheet();
    requestAnimationFrame(() => {
      syncScroll();
      paint();
    });
  }

  try {
    const stored = localStorage.getItem("paginas");
    if (stored === "0") setOn(false);
    else setOn(true);
  } catch {
    setOn(true);
  }

  toggle?.addEventListener("click", () => setOn(!root.hasAttribute("data-paginas")));
  zonaIzq?.addEventListener("click", () => go(-1));
  zonaDer?.addEventListener("click", () => go(1));

  window.addEventListener("keydown", (event) => {
    if (!root.hasAttribute("data-paginas")) return;
    const t = event.target as HTMLElement | null;
    if (t && t.closest("input, textarea, select, [contenteditable='true']")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  });

  function onDown(event: PointerEvent) {
    if (!root.hasAttribute("data-paginas")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest(".leer-bar, .skip")) return;
    if (busy && flipAnim) {
      const current = getComputedStyle(frente).transform;
      stopAnim();
      frente.style.transform = current === "none" ? "" : current;
      busy = false;
    }
    dragging = false;
    didDrag = false;
    dir = 0;
    startX = event.clientX;
    startY = event.clientY;
    startT = event.timeStamp;
    lastX = event.clientX;
    lastT = event.timeStamp;
    pointerId = event.pointerId;
  }

  function onMove(event: PointerEvent) {
    if (pointerId !== event.pointerId) return;
    if (!root.hasAttribute("data-paginas")) return;
    lastX = event.clientX;
    lastT = event.timeStamp;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (!dragging) {
      if (Math.abs(dx) < THRESH) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.15) return;
      const nextDir = dx < 0 ? 1 : -1;
      const next = page + nextDir;
      if (next < 0 || next >= count()) return;
      dragging = true;
      didDrag = true;
      dir = nextDir;
      stopAnim();
      prepare(dir);
      try {
        libro.setPointerCapture(event.pointerId);
      } catch {
        /* iOS older */
      }
    }
    if (!dragging) return;
    event.preventDefault();
    const signed = dir > 0 ? startX - event.clientX : event.clientX - startX;
    const p = Math.max(0, Math.min(1, signed / pageWidth()));
    applyPose(dir, p);
  }

  function onUp(event: PointerEvent) {
    if (pointerId !== event.pointerId) return;
    pointerId = null;
    if (!dragging) return;
    dragging = false;
    const signed = dir > 0 ? startX - event.clientX : event.clientX - startX;
    const p = Math.max(0, Math.min(1, signed / pageWidth()));
    const dt = Math.max(1, event.timeStamp - lastT);
    const v = (dir > 0 ? lastX - event.clientX : event.clientX - lastX) / dt;
    const flick = v > VELOCITY || (event.timeStamp - startT > 0 && signed / (event.timeStamp - startT) > VELOCITY);
    const commit = p > COMMIT || flick;
    animateTo(dir, p, commit ? 1 : 0, commit);
  }

  libro.addEventListener("pointerdown", onDown);
  libro.addEventListener("pointermove", onMove);
  libro.addEventListener("pointerup", onUp);
  libro.addEventListener("pointercancel", onUp);
  libro.addEventListener(
    "click",
    (event) => {
      if (!didDrag) return;
      event.preventDefault();
      event.stopPropagation();
      didDrag = false;
    },
    true,
  );

  window.addEventListener("resize", () => {
    page = clampPage(page);
    syncScroll();
    paint();
  });

  const ro = new ResizeObserver(() => {
    page = clampPage(page);
    syncScroll();
    paint();
  });
  ro.observe(colFrente);
  colFrente.querySelectorAll("img").forEach((img) => {
    if (!img.complete) img.addEventListener("load", () => {
      syncScroll();
      paint();
    });
  });

  requestAnimationFrame(() => {
    syncScroll();
    paint();
  });
}
