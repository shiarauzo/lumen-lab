const MESES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

function parts(date: Date) {
  // Frontmatter dates are calendar days (YYYY-MM-DD as UTC midnight).
  return {
    day: date.getUTCDate(),
    month: date.getUTCMonth() + 1,
    year: date.getUTCFullYear(),
  };
}

export function fechaCorta(date: Date) {
  const { day, month, year } = parts(date);
  return `${day} ${MESES[month - 1]} ${year}`;
}

export function fechaLarga(date: Date) {
  const { day, month, year } = parts(date);
  const nombres = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];
  return `${day} de ${nombres[month - 1]} de ${year}`;
}
