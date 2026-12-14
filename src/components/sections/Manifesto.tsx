import { useEffect, useRef } from "react";
import { FACTS, MANIFESTO } from "../../data/content";
import { gsap, reducedMotion } from "../../lib/motion";

const words = MANIFESTO.split(/(\*[^*]+\*[.,:]?|\s+)/)
  .filter((w) => w.trim())
  .flatMap((chunk) => {
    const marked = chunk.startsWith("*");
    return chunk.replace(/\*/g, "").split(" ").map((text) => ({ text, marked }));
  });

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".word", { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 70%", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="rounded-t-[2.5rem] bg-ink px-6 py-28 text-paper md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="manifesto display text-center text-4xl leading-[1.02] md:text-6xl">
          {words.map((w, i) => (
            <span key={i}>
              <span className={`word inline-block ${w.marked ? "font-serif font-normal normal-case italic text-muted-inverse" : ""}`}>{w.text}</span>{" "}
            </span>
          ))}
        </p>
        <dl className="mt-20 grid gap-8 border-t border-paper/15 pt-10 md:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.label} data-reveal>
              <dt className="text-xs font-bold uppercase tracking-[0.25em] text-muted-inverse">{f.label}</dt>
              <dd className="mt-3 text-xl font-bold">{f.value}</dd>
              <dd className="mt-1 text-sm text-paper/60">{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
