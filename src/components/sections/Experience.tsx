import { useEffect, useRef } from "react";
import { AREAS } from "../../data/content";
import { gsap } from "../../lib/motion";
import SectionTitle from "../ui/SectionTitle";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // En pantallas grandes el scroll vertical mueve las tarjetas en horizontal.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      el.classList.add("is-horizontal");
      // Si las tarjetas no caben a lo alto, se quedan en cuadrícula para no cortarlas.
      if (root.current!.offsetHeight > window.innerHeight + 1) {
        el.classList.remove("is-horizontal");
        return;
      }
      const distance = () => el.scrollWidth - document.documentElement.clientWidth;
      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: root.current, pin: true, scrub: true, start: "top top", end: () => `+=${distance()}`, invalidateOnRefresh: true },
      });
      return () => el.classList.remove("is-horizontal");
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" ref={root} className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-4 pt-20">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <SectionTitle size="md" reveal={false} accent="por áreas">Experiencia</SectionTitle>
        <p className="mt-2 max-w-3xl text-ink/70">
          Un conjunto de áreas en las que me he desempeñado y lo que sé hacer en cada una.
        </p>
      </div>
      <div ref={track} className="areas mt-5 px-6 md:px-10">
        {AREAS.map((area, i) => (
          <article key={area.title} className="area-card group flex flex-col rounded-3xl border-2 border-ink bg-paper p-6 transition-colors duration-300 hover:bg-ink hover:text-paper">
            <span className="font-serif text-3xl italic text-neutral-500 group-hover:text-neutral-400">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="display mt-1 text-2xl leading-none sm:text-3xl">{area.title}</h3>
            <p className="mt-2 text-sm font-medium">{area.summary}</p>
            <ul className="mt-3 space-y-1.5 text-sm opacity-75">
              {area.points.map((p) => (
                <li key={p} className="flex gap-2"><span aria-hidden>→</span>{p}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {area.stack.map((s) => (
                <span key={s} className="rounded-full border border-current px-3 py-1 text-xs">{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
