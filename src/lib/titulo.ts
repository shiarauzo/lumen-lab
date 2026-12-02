export function resaltarTitulo(title: string, word?: string) {
  if (!word) return title;
  const index = title.indexOf(word);
  if (index === -1) return title;
  const before = title.slice(0, index);
  const after = title.slice(index + word.length);
  return `${before}<span class="resalte">${word}</span>${after}`;
}
