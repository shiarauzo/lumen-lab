import { readFileSync } from "node:fs";

const texts = {
  interfaz: [
    "Revista digital de divulgación científica para Latinoamérica.",
    "Ciencia y tecnología en español claro, para quien empieza a investigar.",
    "Aún no hay artículos publicados. El primero sale el 27 de diciembre de 2026. Puedes seguir la revista por RSS.",
    "Aún no hay noticias. Cuando salgan, cada una tendrá su fuente y su fecha.",
    "No encontramos esta página. Puede que el enlace esté mal escrito o que la página ya no exista.",
  ],
  acerca: readFileSync(new URL("../src/pages/acerca.astro", import.meta.url), "utf8")
    .match(/<p>([^<]+)<\/p>/g)
    ?.map((p) => p.replace(/<\/?p>/g, "")) ?? [],
};

function silabas(word) {
  const w = word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]/g, "");
  if (!w) return 0;
  const groups = w.match(/[aeiou]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

function score(text) {
  const sentences = text.split(/[.!?¡¿]+/).map((s) => s.trim()).filter(Boolean);
  const words = text.split(/\s+/).filter((w) => /[a-záéíóúñü]/i.test(w));
  const syll = words.reduce((n, w) => n + silabas(w), 0);
  const P = (syll / Math.max(1, words.length)) * 100;
  const F = words.length / Math.max(1, sentences.length);
  return {
    score: 206.84 - 0.6 * P - 1.02 * F,
    words: words.length,
    sentences: sentences.length,
  };
}

let failed = false;
for (const [name, list] of Object.entries(texts)) {
  const joined = list.join(" ");
  const result = score(joined);
  const ok = result.score >= 70;
  if (!ok) failed = true;
  console.log(`${name}: ${result.score.toFixed(1)} (meta ≥ 70) ${ok ? "ok" : "BAJO"}`);
}
if (failed) process.exitCode = 1;
