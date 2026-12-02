export const VIEWS = [
  { id: "web", label: "Web" },
  { id: "paginas", label: "Páginas" },
] as const;

export type ViewMode = (typeof VIEWS)[number]["id"];

export const VIEW_EVENT = "lumen-view";

export function readView(): ViewMode {
  if (typeof document === "undefined") return "web";
  const value = document.documentElement.getAttribute("data-view");
  if (value === "paginas" || value === "web") return value;
  return "web";
}

export function subscribeView(onStoreChange: () => void) {
  window.addEventListener(VIEW_EVENT, onStoreChange);
  return () => window.removeEventListener(VIEW_EVENT, onStoreChange);
}

export function applyView(view: ViewMode) {
  document.documentElement.setAttribute("data-view", view);
  try {
    localStorage.setItem("lumen-view", view);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(VIEW_EVENT));
}
