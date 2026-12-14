import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "../../lib/motion";
import Logo from "../ui/Logo";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(n, {
      v: 100,
      duration: reducedMotion() ? 0.1 : 1.1,
      ease: "power2.inOut",
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(n.v));
      },
    }).to(root.current, { yPercent: -100, duration: reducedMotion() ? 0.1 : 0.8, ease: "power4.inOut" });
    return () => {
      tl.kill();
    };
  }, [onDone]);

  return (
    <div
      ref={root}
      onClick={onDone}
      className="fixed inset-0 z-[100] flex cursor-pointer items-end justify-between bg-ink p-6 text-paper md:p-10"
    >
      <span className="flex items-center gap-3">
        <Logo inverted className="h-12 w-16" />
        <span className="display text-3xl">MAZP</span>
      </span>
      <span className="display text-[22vw] leading-[0.8] text-paper md:text-[14vw]">
        <span ref={count}>0</span>
      </span>
    </div>
  );
}
