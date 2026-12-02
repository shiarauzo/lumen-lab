const dateFmt = new Intl.DateTimeFormat("es-419", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const monthFmt = new Intl.DateTimeFormat("es-419", {
  month: "short",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return dateFmt.format(d);
}

export function formatMetaDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const month = monthFmt.format(d).replace(".", "").replace("sept", "sep");
  return `${month}, ${d.getUTCDate()} ${d.getUTCFullYear()}`;
}

export function readingLabel(minutes: number): string {
  return minutes === 1 ? "1 min de lectura" : `${minutes} min de lectura`;
}

export function kindLabel(kind: "articulos" | "noticias" | "pagina"): string {
  if (kind === "articulos") return "Artículo";
  if (kind === "noticias") return "Noticia";
  return "Página";
}

export function splitTitle(title: string, explicit?: string[]): string[] {
  if (explicit && explicit.length > 0) return explicit;
  const words = title.trim().split(/\s+/);
  if (words.length <= 3) return [title];
  const lines = words.length <= 6 ? 2 : 3;
  const size = Math.ceil(words.length / lines);
  const out: string[] = [];
  for (let i = 0; i < words.length; i += size) {
    out.push(words.slice(i, i + size).join(" "));
  }
  return out;
}
