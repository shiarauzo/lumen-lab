// halftone.js — genera un campo de puntos (SVG) determinista a partir de una semilla.
// Sin dependencias. Úsalo en build (Astro frontmatter) para portada, artículos y OG.
export function rng(seed) {
  // mulberry32
  let a =
    ([...String(seed)].reduce(
      (h, c) => (Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0),
      2166136261,
    ) >>> 0);
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function valueNoise(rand, cols, rows) {
  const g = Array.from({ length: (rows + 1) * (cols + 1) }, rand);
  return (x, y) => {
    const fx = x * cols,
      fy = y * rows,
      ix = Math.floor(fx),
      iy = Math.floor(fy);
    const tx = fx - ix,
      ty = fy - iy,
      s = (t) => t * t * (3 - 2 * t);
    const v = (i, j) => g[Math.min(j, rows) * (cols + 1) + Math.min(i, cols)];
    const a = v(ix, iy) + (v(ix + 1, iy) - v(ix, iy)) * s(tx);
    const b = v(ix, iy + 1) + (v(ix + 1, iy + 1) - v(ix, iy + 1)) * s(tx);
    return a + (b - a) * s(ty);
  };
}
/** @returns {string} SVG con <path> de círculos (currentColor) + puntos de acento */
export function halftoneSVG({
  w = 480,
  h = 480,
  cell = 12,
  seed = "lumen",
  shape = "disc",
  rMax = 0.46,
  rMin = 0.04,
  accent = 3,
  label = "",
} = {}) {
  const rand = rng(seed),
    n = valueNoise(rng(seed + "n"), 3, 3);
  const cols = Math.floor(w / cell),
    rows = Math.floor(h / cell);
  const ox = (w - cols * cell) / 2 + cell / 2,
    oy = (h - rows * cell) / 2 + cell / 2;
  const dots = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const u = (i + 0.5) / cols,
        v = (j + 0.5) / rows;
      let m = 1;
      if (shape === "disc") {
        const d = Math.hypot(u - 0.5, v - 0.5) / 0.5;
        m = d > 1 ? 0 : 1 - d * 0.35;
      }
      const t = n(u, v) * 0.75 + (1 - v) * 0.25;
      const r = (rMin + (rMax - rMin) * t) * cell * m;
      if (r >= 0.35) dots.push({ x: ox + i * cell, y: oy + j * cell, r, t });
    }
  const sorted = [...dots].sort((a, b) => b.r - a.r),
    set = new Set(sorted.slice(0, accent));
  const L = 5,
    rs = dots.map((d) => d.r),
    lo = Math.min(...rs),
    hi = Math.max(...rs);
  const lv = Array.from({ length: L }, () => []);
  for (const d of dots)
    if (!set.has(d))
      lv[Math.min(L - 1, Math.floor(((d.r - lo) / (hi - lo + 1e-6)) * L))].push(d);
  const q = (v) => Math.round(v);
  const paths = lv
    .map((g, k) => {
      if (!g.length) return "";
      const rr = g.reduce((s2, d) => s2 + d.r, 0) / g.length;
      return `<path stroke="currentColor" stroke-width="${(2 * rr).toFixed(1)}" d="${g.map((d) => `M${q(d.x)} ${q(d.y)}h0`).join("")}"/>`;
    })
    .join("");
  const acc = [...set]
    .map(
      (d) =>
        `<path stroke="var(--accent,#5A44FF)" stroke-width="${(2 * d.r).toFixed(1)}" d="M${q(d.x)} ${q(d.y)}h0"/>`,
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke-linecap="round" role="${label ? "img" : "presentation"}"${label ? ` aria-label="${label}"` : ' aria-hidden="true"'}>${paths}${acc}</svg>`;
}
