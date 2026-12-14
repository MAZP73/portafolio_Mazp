/* Tema de la página. Oscuro por defecto; "system" sigue al sistema operativo.
   index.html repite esta resolución antes de cargar, para que no haya destello. */
export type Theme = "light" | "dark" | "system";

const KEY = "tema";
export const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)");

export function getTheme(): Theme {
  const saved = localStorage.getItem(KEY);
  return saved === "light" || saved === "system" ? saved : "dark";
}

export function applyTheme(theme: Theme) {
  localStorage.setItem(KEY, theme);
  const resolved = theme === "system" ? (systemPrefersLight.matches ? "light" : "dark") : theme;
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolved === "light" ? "#ffffff" : "#0a0a0a");
  // Lo escucha lo que no se pinta con CSS, como el fondo en canvas.
  window.dispatchEvent(new Event("themechange"));
}
