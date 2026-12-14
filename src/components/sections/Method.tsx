import { useEffect, useRef, useState } from "react";
import { CLEAN_ARCHITECTURE_URL, LAYERS, PRACTICES } from "../../data/method";
import { useInView } from "../../hooks/useInView";
import { reducedMotion } from "../../lib/motion";
import SectionTitle from "../ui/SectionTitle";
import MethodDiagram from "./MethodDiagram";

export default function Method() {
  const root = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);
  const visible = useInView(root);
  const [hovered, setHovered] = useState<number | null>(null);

  // Un solo reloj mueve todo el diagrama, y solo cuando la sección está en pantalla.
  useEffect(() => {
    if (!visible || reducedMotion()) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1300);
    return () => window.clearInterval(id);
  }, [visible]);

  const layer = hovered ?? tick % LAYERS.length;
  const step = tick % 5;

  return (
    <section ref={root} aria-labelledby="method-title" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <SectionTitle id="method-title" accent="el orden">Primero</SectionTitle>
      <p data-reveal className="mt-4 max-w-2xl text-ink/70">
        Trabajo con buenas prácticas: antes de escribir código defino dónde va cada cosa, para que otra persona pueda entenderlo y mantenerlo.
      </p>

      <div className="mt-12 grid items-center gap-6 md:grid-cols-2 xl:grid-cols-[1fr_520px_1fr] xl:gap-8">
        <MethodDiagram layer={layer} step={step} onHover={setHovered} />

        <div data-reveal className="self-stretch rounded-3xl border-2 border-ink bg-paper p-6 xl:order-1 xl:self-center">
          <h3 className="display text-2xl">Clean Architecture</h3>
          <p className="mt-1 text-sm text-ink/60">Al centro. Las dependencias apuntan hacia el dominio.</p>
          <ul className="mt-3">
            {LAYERS.map((l, i) => (
              <li key={l.name} onPointerEnter={() => setHovered(i)} onPointerLeave={() => setHovered(null)} className={`border-b py-2 transition-all ${i === layer ? "border-ink pl-2" : "border-ink/15"}`}>
                <span className="block font-mono text-sm font-bold">{l.name}</span>
                <span className="block text-xs text-ink/60">{l.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink/60">
            Referencia:{" "}
            <a href={CLEAN_ARCHITECTURE_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
              Robert C. Martin, “The Clean Architecture”
            </a>
          </p>
        </div>

        <div data-reveal className="self-stretch rounded-3xl bg-ink p-6 text-paper xl:order-3 xl:self-center">
          <h3 className="display text-2xl">Scrum</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-paper/50">Anillo interior</p>
          <p className="mt-2 text-sm text-paper/75">Trabajo por sprints, con el backlog priorizado y entregas cortas.</p>
          <h3 className="display mt-6 border-t border-paper/20 pt-5 text-2xl">CI/CD</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-paper/50">Anillo exterior · GitHub Actions</p>
          <p className="mt-2 text-sm text-paper/75">
            Entrego por pull request con pipelines reutilizables: revisión automática, checks de calidad y seguridad, y despliegue por ramas a desarrollo y producción. También he conectado repositorios a esos pipelines.
          </p>
        </div>
      </div>

      <div data-reveal className="mt-6 rounded-3xl border-2 border-ink bg-paper p-6 md:p-8">
        <h3 className="display text-2xl">Buenas prácticas</h3>
        <ul className="mt-2 grid gap-x-8 md:grid-cols-2">
          {PRACTICES.map((p, i) => (
            <li key={p} className={`flex gap-2 border-b py-3 text-sm font-medium transition-all ${i === tick % PRACTICES.length ? "border-ink pl-2" : "border-ink/15"}`}>
              <span aria-hidden>✓</span>{p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
