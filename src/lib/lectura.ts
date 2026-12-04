export function contarPalabras(texto: string) {
  return texto.trim().split(/\s+/).filter(Boolean).length;
}

export function minutosLectura(texto: string) {
  const palabras = contarPalabras(texto);
  if (palabras < 200) return null;
  return Math.max(1, Math.round(palabras / 200));
}
