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

export function parseDay(value: string | Date): Date | null {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return new Date(
      Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()),
    );
  }

  const raw = String(value ?? "").trim();
  const iso = raw.match(/^(\d{4}-\d{2}-\d{2})/)?.[1];
  if (iso) {
    const fromIso = new Date(`${iso}T00:00:00Z`);
    return Number.isNaN(fromIso.getTime()) ? null : fromIso;
  }

  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Date(
    Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()),
  );
}

export function formatDate(iso: string): string {
  const day = parseDay(iso);
  if (!day) return "";
  return dateFmt.format(day);
}

export function formatMetaDate(iso: string): string {
  const day = parseDay(iso);
  if (!day) return "";
  const month = monthFmt.format(day).replace(".", "").replace("sept", "sep");
  return `${month}, ${day.getUTCDate()} ${day.getUTCFullYear()}`;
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
