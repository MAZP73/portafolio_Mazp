import { reducedMotion } from "./motion";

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

/* Ejecuta el cambio de tema revelándolo en un círculo que nace en (x, y).
   "update" debe cambiar la página de inmediato: antes se captura cómo estaba.
   Si el navegador no lo soporta o se pidió poco movimiento, cambia sin animar. */
export function reveal(update: () => void, x: number, y: number) {
  if (!document.startViewTransition || reducedMotion()) return update();
  const { style } = document.documentElement;
  style.setProperty("--reveal-x", `${x}px`);
  style.setProperty("--reveal-y", `${y}px`);
  document.startViewTransition(update);
}
