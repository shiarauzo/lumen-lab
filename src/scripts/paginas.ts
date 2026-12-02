const prose = document.querySelector<HTMLElement>(".prose");
const toggle = document.getElementById("btn-paginas");
const status = document.getElementById("pager-status");
const prev = document.getElementById("btn-prev");
const next = document.getElementById("btn-next");
if (!prose || !toggle) {
  /* no-op */
} else {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function pages() {
    const w = prose!.clientWidth || 1;
    return Math.max(1, Math.round(prose!.scrollWidth / w));
  }
  function index() {
    const w = prose!.clientWidth || 1;
    return Math.min(pages() - 1, Math.max(0, Math.round(prose!.scrollLeft / w)));
  }
  function paint() {
    const on = document.documentElement.hasAttribute("data-paginas");
    const n = pages();
    const i = index() + 1;
    if (status) {
      status.hidden = !on;
      status.textContent = on ? `Página ${i} de ${n}` : "";
    }
    if (prev) prev.hidden = !on;
    if (next) next.hidden = !on;
    toggle!.textContent = on ? "Ver todo seguido" : "Pasar páginas";
    if (prev) (prev as HTMLButtonElement).disabled = index() === 0;
    if (next) (next as HTMLButtonElement).disabled = index() >= n - 1;
  }
  function go(dir: number) {
    const w = prose!.clientWidth;
    prose!.scrollTo({
      left: (index() + dir) * w,
      behavior: reduce.matches ? "auto" : "smooth",
    });
  }
  function setOn(on: boolean) {
    if (on) document.documentElement.setAttribute("data-paginas", "");
    else document.documentElement.removeAttribute("data-paginas");
    try {
      localStorage.setItem("paginas", on ? "1" : "0");
    } catch {
      /* private */
    }
    paint();
  }
  try {
    if (localStorage.getItem("paginas") === "1") setOn(true);
  } catch {
    /* private */
  }
  toggle.addEventListener("click", () => setOn(!document.documentElement.hasAttribute("data-paginas")));
  prev?.addEventListener("click", () => go(-1));
  next?.addEventListener("click", () => go(1));
  prose.addEventListener("scroll", paint, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (!document.documentElement.hasAttribute("data-paginas")) return;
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
  paint();
}
