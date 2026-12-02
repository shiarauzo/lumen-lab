import { Resvg } from "@resvg/resvg-js";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { halftoneSVG } from "./halftone.js";

const root = process.cwd();

function font(rel: string) {
  return readFileSync(join(root, rel));
}

export async function renderOg({
  title,
  label = "LUMEN LAB · EDICIÓN 01",
  seed = "default",
}: {
  title: string;
  label?: string;
  seed?: string;
}) {
  const newsreader = font("node_modules/@fontsource/newsreader/files/newsreader-latin-500-normal.woff");
  const plex = font("node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff");
  const svgHalftone = halftoneSVG({
    w: 480,
    h: 480,
    cell: 16,
    seed,
    shape: "disc",
    accent: 3,
  }).replaceAll("currentColor", "#111110");
  const dataUri = `data:image/svg+xml;base64,${Buffer.from(svgHalftone).toString("base64")}`;

  const tree = {
    type: "div",
    props: {
      style: {
        width: "1200px",
        height: "630px",
        display: "flex",
        background: "#F4EFE3",
        color: "#111110",
        padding: "56px 64px",
        fontFamily: "Newsreader",
      },
      children: [
        {
          type: "div",
          props: {
            style: { display: "flex", flexDirection: "column", width: "680px", justifyContent: "space-between" },
            children: [
              {
                type: "div",
                props: {
                  style: {
                    fontFamily: "IBM Plex Mono",
                    fontSize: "22px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#605F5A",
                  },
                  children: label,
                },
              },
              {
                type: "div",
                props: {
                  style: {
                    fontSize: "72px",
                    fontWeight: 500,
                    lineHeight: 1.08,
                    letterSpacing: "-0.02em",
                    textAlign: "left",
                  },
                  children: title,
                },
              },
              {
                type: "div",
                props: {
                  style: { fontFamily: "Newsreader", fontSize: "28px", fontWeight: 500 },
                  children: "Lumen Lab",
                },
              },
            ],
          },
        },
        {
          type: "img",
          props: {
            src: dataUri,
            width: 400,
            height: 400,
            style: { position: "absolute", right: "64px", top: "115px" },
          },
        },
      ],
    },
  };

  const svg = await satori(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Newsreader", data: newsreader, weight: 500, style: "normal" },
      { name: "IBM Plex Mono", data: plex, weight: 400, style: "normal" },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return sharp(png).png({ palette: true, compressionLevel: 9 }).toBuffer();
}
