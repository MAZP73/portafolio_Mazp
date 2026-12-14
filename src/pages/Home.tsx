import { useCallback, useEffect, useState } from "react";
import { PROFILE } from "../data/content";
import { gsap, reducedMotion, ScrollTrigger, startSmoothScroll } from "../lib/motion";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import Manifesto from "../components/sections/Manifesto";
import Method from "../components/sections/Method";
import Navbar from "../components/layout/Navbar";
import Network from "../components/layout/Network";
import Preloader from "../components/layout/Preloader";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";

export default function Home() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => startSmoothScroll(), []);

  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 60, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {!ready && <Preloader onDone={done} />}
      <Network />
      <Navbar />
      <main className="relative">
        <Hero ready={ready} />
        <Manifesto />
        <Skills />
        <Experience />
        <Method />
        <Projects />
        <Contact />
      </main>
      <div className="relative">
        <Footer />
      </div>
      <a href={`https://wa.me/${PROFILE.phone}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 bg-ink text-paper shadow-xl transition hover:scale-110">
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}
