import { useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/content";
import type { Project } from "../../types/content";
import ProjectModal from "../ui/ProjectModal";
import SectionTitle from "../ui/SectionTitle";

/* Inclina la tarjeta hacia el cursor. */
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`);
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
};
const flat = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <SectionTitle accent="publicados">Proyectos</SectionTitle>
      <p data-reveal className="mt-4 text-ink/70">Haz clic en un proyecto para ver el detalle.</p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <div key={p.id} data-reveal className={i === 0 ? "md:col-span-2 lg:col-span-3" : ""}>
            <button onClick={() => setSelected(p)} onPointerMove={tilt} onPointerLeave={flat} className={`tilt group h-full w-full overflow-hidden rounded-3xl border-2 border-ink bg-paper text-left ${i === 0 ? "lg:grid lg:grid-cols-[1.6fr_1fr]" : "flex flex-col"}`}>
              <div className={`overflow-hidden border-ink bg-white ${i === 0 ? "aspect-[16/10] border-b-2 lg:border-b-0 lg:border-r-2" : "aspect-[16/10] w-full border-b-2"}`}>
                <img src={p.images[0]} alt="" loading="lazy" className={`h-full w-full transition duration-700 group-hover:scale-105 ${i === 0 ? "object-cover object-top" : "object-contain"}`} />
              </div>
              <div className="flex flex-1 flex-col justify-end p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">{p.category} · {p.year}</p>
                <h3 className={`display mt-2 flex items-start justify-between gap-3 leading-none ${i === 0 ? "text-4xl md:text-5xl" : "text-2xl"}`}>
                  {p.title}
                  <ArrowUpRight className="shrink-0 transition group-hover:rotate-45" />
                </h3>
                {i === 0 && <p className="mt-4 line-clamp-4 text-sm text-ink/70">{p.description}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded-full border border-ink/25 px-3 py-1 text-xs">{t}</span>
                  ))}
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
