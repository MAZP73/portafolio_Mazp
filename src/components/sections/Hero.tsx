import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { PROFILE, ROLES, SOCIALS } from "../../data/content";
import { gsap, reducedMotion, scrollToId } from "../../lib/motion";
import { useRotatingText } from "../../hooks/useRotatingText";
import Roll from "../ui/Roll";
import HeroScene from "./HeroScene";

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const role = useRotatingText(ROLES);

  useEffect(() => {
    if (!ready || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".line > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" });
      gsap.from(".fade", { opacity: 0, y: 24, duration: 0.8, stagger: 0.1, delay: 0.4, ease: "power3.out" });
      gsap.to(".hero-title", { yPercent: -14, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="inicio" ref={root} className="mx-auto grid min-h-svh max-w-7xl items-center gap-12 px-6 pb-16 pt-28 md:px-10 lg:grid-cols-[1.25fr_1fr]">
      <div className="hero-title">
        <p className="fade mb-4 text-xs font-bold uppercase tracking-[0.3em]">MAZP · {PROFILE.name}</p>
        <h1 className="display text-[19vw] leading-[0.86] lg:text-[8.5rem]">
          <span className="line"><span>Código</span></span>
          <span className="line"><span className="font-serif font-normal normal-case italic text-neutral-500">que trabaja</span></span>
          <span className="line"><span>por ti</span></span>
        </h1>
        <p className="fade mt-6 inline-block min-h-11 rounded-lg bg-ink px-4 py-2 text-lg font-semibold text-paper">
          {role}
          <span className="caret">|</span>
        </p>
        <p className="fade mt-4 max-w-md text-ink/70">
          Ingeniero de Software en {PROFILE.location}. Construyo, pruebo y entrego automatizaciones, APIs y plataformas web de principio a fin.
        </p>
        <div className="fade mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId("experience")} className="group flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-bold text-paper">
            <Roll text="Ver mi experiencia" /> <ArrowDown size={16} />
          </button>
          <button onClick={() => scrollToId("contact")} className="group rounded-lg border border-ink bg-paper px-6 py-3 text-sm font-bold">
            <Roll text="Contáctame" />
          </button>
        </div>
        <div className="fade mt-8 flex gap-6 text-sm font-semibold">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="group">
              <Roll text={s.label} />
            </a>
          ))}
        </div>
      </div>
      <div className="fade">
        <HeroScene />
      </div>
    </section>
  );
}
