import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "lenis/dist/lenis.css";
import "./index.css";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// El portafolio es una sola página: cualquier otra ruta muestra la 404.
const isHome = ["/", "/index.html"].includes(window.location.pathname);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isHome ? <Home /> : <NotFound />}
  </StrictMode>,
);
