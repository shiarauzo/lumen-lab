import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

export type PieceKind = "articulos" | "noticias";
export type PieceStatus = "publicado" | "proximamente" | "ejemplo";

export type Source = {
  title: string;
  url?: string;
  ejemplo?: boolean;
};

export type PieceMeta = {
  slug: string;
  kind: PieceKind;
  title: string;
  titleLines?: string[];
  bajada: string;
  date: string;
  status: PieceStatus;
  featured?: boolean;
  cover?: "slit" | "none";
  video?: boolean;
  videoCaption?: string;
  sources: Source[];
  readingMinutes: number;
};

export type Piece = PieceMeta & {
  body: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function toIsoDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const raw = String(value ?? "");
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  return raw;
}

function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function parseFile(kind: PieceKind, filename: string): Piece {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, kind, filename), "utf8");
  const { data, content } = matter(raw);
  const status = (data.status ?? "publicado") as PieceStatus;

  return {
    slug,
    kind,
    title: String(data.title ?? slug),
    titleLines: Array.isArray(data.titleLines)
      ? (data.titleLines as string[]).map(String)
      : undefined,
    bajada: String(data.bajada ?? ""),
    date: toIsoDate(data.date),
    status,
    featured: Boolean(data.featured),
    cover: data.cover === "slit" ? "slit" : "none",
    video: Boolean(data.video),
    videoCaption: data.videoCaption ? String(data.videoCaption) : undefined,
    sources: Array.isArray(data.sources) ? (data.sources as Source[]) : [],
    readingMinutes: readingMinutes(content),
    body: content,
  };
}

function listFiles(kind: PieceKind): string[] {
  const dir = path.join(CONTENT_DIR, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".mdx") || name.endsWith(".md"))
    .sort();
}

export const listPieces = cache((kind: PieceKind): PieceMeta[] => {
  return listFiles(kind)
    .map((file) => {
      const { body, ...meta } = parseFile(kind, file);
      void body;
      return meta;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const getPiece = cache((kind: PieceKind, slug: string): Piece | null => {
  const match = listFiles(kind).find((file) => file.replace(/\.mdx?$/, "") === slug);
  if (!match) return null;
  return parseFile(kind, match);
});

export function allPieces(): PieceMeta[] {
  return [...listPieces("articulos"), ...listPieces("noticias")].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function featuredPiece(): PieceMeta | undefined {
  return listPieces("articulos").find((p) => p.featured) ?? listPieces("articulos")[0];
}

export function hrefFor(piece: Pick<PieceMeta, "kind" | "slug">): string {
  return `/${piece.kind}/${piece.slug}`;
}
