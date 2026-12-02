export const THEME_SCRIPT = `(function(){
  var key = "lumen-mode";
  var allowed = { light: 1, dark: 1, lectura: 1 };
  var stored = null;
  try { stored = localStorage.getItem(key); } catch (e) {}
  var mode = allowed[stored] ? stored : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  var root = document.documentElement;
  root.setAttribute("data-mode", mode);
  var scale = "1";
  try { scale = localStorage.getItem("lumen-read-scale") || "1"; } catch (e) {}
  if (scale !== "1" && scale !== "1.125" && scale !== "1.25") scale = "1";
  root.style.setProperty("--read-scale", scale);
  var view = "web";
  try { view = localStorage.getItem("lumen-view") || "web"; } catch (e) {}
  if (view !== "web" && view !== "paginas") view = "web";
  root.setAttribute("data-view", view);
})();`;
