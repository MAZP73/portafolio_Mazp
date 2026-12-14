import { ArrowLeft } from "lucide-react";
import Network from "../components/layout/Network";
import Logo from "../components/ui/Logo";

export default function NotFound() {
  return (
    <>
      <Network />
      <main className="relative flex min-h-svh flex-col items-center justify-center gap-8 px-5 py-12 text-center">
        <a href="/" aria-label="MAZP, ir al inicio" className="flex items-center gap-2">
          <Logo className="h-10 w-14" />
          <span className="display text-3xl">MAZP</span>
        </a>

        <h1 className="display text-[38vw] leading-[0.8] md:text-[14rem]">404</h1>
        <p className="font-serif text-4xl italic text-neutral-500 md:text-5xl">página no encontrada</p>

        <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-ink bg-ink p-5 text-left font-mono text-sm leading-7 text-paper">
          <p className="break-all font-bold">$ cd {window.location.pathname}</p>
          <p className="text-paper/70">&gt; no existe ese archivo o directorio</p>
          <p className="font-bold">
            $ cd ~ <span className="caret">▌</span>
          </p>
        </div>

        <a href="/" className="flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-bold text-paper transition hover:scale-105">
          <ArrowLeft size={16} aria-hidden /> Volver al inicio
        </a>
      </main>
    </>
  );
}
