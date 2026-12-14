import { useEffect, useRef, useState } from "react";
import { SKILLS } from "../../data/content";
import { useInView } from "../../hooks/useInView";
import { reducedMotion } from "../../lib/motion";
import SectionTitle from "../ui/SectionTitle";

const COMMAND = "$ mazp --skills";
const LINES = [COMMAND, ...SKILLS.map((g) => `> ${g.title.toLowerCase()}: ${g.items.join(" · ")}`)];
const TOTAL = LINES.reduce((n, l) => n + l.length, 0);

export default function Skills() {
  const [typed, setTyped] = useState(() => (reducedMotion() ? TOTAL : 0));
  const box = useRef<HTMLButtonElement>(null);
  const visible = useInView(box, 0.3);
  const done = typed >= TOTAL;

  useEffect(() => {
    if (!visible || done) return;
    const id = window.setInterval(() => setTyped((n) => n + 2), 20);
    return () => window.clearInterval(id);
  }, [visible, done]);

  // Cuántos caracteres de cada línea ya se escribieron.
  const starts = LINES.map((_, i) => LINES.slice(0, i).reduce((n, l) => n + l.length, 0));
  const current = done ? LINES.length - 1 : starts.filter((s) => s <= typed).length - 1;

  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-5xl px-6 py-24 md:px-10">
      <SectionTitle id="skills-title" accent="manejo">Lo que</SectionTitle>
      <div data-reveal className="mt-10">
        <button
          ref={box}
          type="button"
          onClick={() => setTyped(done ? 0 : TOTAL)}
          className="block w-full overflow-hidden rounded-3xl border-2 border-ink bg-ink text-left font-mono text-paper shadow-[10px_10px_0_0_rgb(var(--ink)/0.15)]"
        >
          <span aria-hidden className="flex items-center gap-2 border-b border-paper/15 px-5 py-3">
            <span className="h-3 w-3 rounded-full border border-paper/50" />
            <span className="h-3 w-3 rounded-full border border-paper/50" />
            <span className="h-3 w-3 rounded-full bg-paper/50" />
            <span className="ml-3 hidden truncate text-xs text-paper/50 min-[380px]:inline">mazp@portafolio: ~</span>
            <span className="ml-auto text-xs text-paper/50">{done ? "repetir ↻" : "mostrar todo"}</span>
          </span>
          <span aria-hidden className="block p-5 text-sm leading-7 md:p-8 md:text-base md:leading-8">
            {LINES.map((line, i) => (
              // El texto pendiente queda invisible para que la caja no cambie de tamaño.
              <span key={line} className="block pl-[2ch] -indent-[2ch]">
                <span className={i === 0 ? "font-bold" : "text-paper/75"}>{line.slice(0, Math.max(0, typed - starts[i]))}</span>
                {i === current && <span className="caret">▌</span>}
                <span className="invisible">{line.slice(Math.max(0, typed - starts[i]))}</span>
              </span>
            ))}
          </span>
          <span className="sr-only">
            {SKILLS.map((g) => `${g.title}: ${g.items.join(", ")}. `)}
          </span>
        </button>
      </div>
    </section>
  );
}
