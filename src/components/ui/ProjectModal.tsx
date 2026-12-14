import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { lockScroll } from "../../lib/motion";
import type { Project } from "../../types/content";

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [image, setImage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current!;
    if (!el.open) el.showModal();
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={project.title}
      className="modal m-auto max-h-[92vh] w-[min(64rem,94vw)] overflow-y-auto rounded-3xl border-2 border-ink bg-paper p-0 text-ink"
    >
      <div className="p-5 md:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">{project.category} · {project.year}</p>
            <h2 className="display mt-2 text-3xl leading-none md:text-5xl">{project.title}</h2>
          </div>
          <button onClick={onClose} aria-label="Cerrar" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink text-paper">
            <X size={20} />
          </button>
        </div>

        <img src={project.images[image]} alt={`${project.title}, imagen ${image + 1}`} className="aspect-[16/10] w-full rounded-2xl border border-ink/20 bg-white object-contain" />
        {project.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {project.images.map((src, i) => (
              <button key={src} onClick={() => setImage(i)} aria-label={`Imagen ${i + 1}`} className={`w-24 overflow-hidden rounded-lg border-2 bg-white ${i === image ? "border-ink" : "border-transparent opacity-60"}`}>
                <img src={src} alt="" className="aspect-[16/10] w-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 grid gap-8 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="leading-relaxed text-ink/80">{project.description}</p>
            {project.highlights && (
              <ul className="mt-4 space-y-2 text-sm">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2"><span aria-hidden>→</span>{h}</li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-full border border-ink/25 px-3 py-1 text-xs">{t}</span>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2">
              {project.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-between rounded-lg border border-ink px-4 py-2.5 text-sm font-bold ${i === 0 ? "bg-ink text-paper" : ""}`}>
                  {l.label} <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
