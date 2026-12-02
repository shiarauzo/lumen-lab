import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const mark = readFileSync(new URL("../src/assets/lumen-lab-mark.svg", import.meta.url), "utf8")
  .replaceAll("currentColor", "#111110")
  .replaceAll("var(--lumen-accent,#111110)", "#5A44FF")
  .replaceAll("var(--lumen-accent,currentColor)", "#5A44FF");

async function make(size, file, { background = "#F4EFE3", pad = 0.18 } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const glyph = await sharp(Buffer.from(mark)).resize(inner, inner).png().toBuffer();
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background,
    },
  })
    .composite([{ input: glyph, gravity: "center" }])
    .png()
    .toFile(fileURLToPath(new URL(`../public/${file}`, import.meta.url)));
}

await make(180, "apple-touch-icon.png");
await make(192, "icon-192.png");
await make(512, "icon-512.png");
console.log("icons written");
