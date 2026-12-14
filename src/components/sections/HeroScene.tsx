import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "../../hooks/useInView";
import { reducedMotion } from "../../lib/motion";

import { BUBBLES, DROPS, H, HAND_BACK, HAND_FRONT, SNIPPETS, W, WINDOW_LEFT, WINDOW_RIGHT } from "../../data/scene";

/* La ilustración se anima por capas: manos, lluvia, luz del monitor y zonas clicables. */
export default function HeroScene() {
  const [typed, setTyped] = useState({ line: 0, chars: 0 });
  const [boost, setBoost] = useState(false);
  const [rain, setRain] = useState(true);
  const [flash, setFlash] = useState(0);
  const [bubble, setBubble] = useState<keyof typeof BUBBLES | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root);
  const boostTimer = useRef(0);
  const bubbleTimer = useRef(0);

  const speedUp = useCallback(() => {
    setBoost(true);
    window.clearTimeout(boostTimer.current);
    boostTimer.current = window.setTimeout(() => setBoost(false), 900);
  }, []);

  const say = (who: keyof typeof BUBBLES) => {
    setBubble(who);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), 2500);
    if (who !== "cat") speedUp();
  };

  useEffect(() => {
    const onKey = () => speedUp();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(boostTimer.current);
      window.clearTimeout(bubbleTimer.current);
    };
  }, [speedUp]);

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    const id = window.setInterval(() => {
      setTyped(({ line, chars }) =>
        chars < SNIPPETS[line].length + 8
          ? { line, chars: chars + 1 }
          : { line: (line + 1) % SNIPPETS.length, chars: 0 },
      );
    }, boost ? 22 : 70);
    return () => window.clearInterval(id);
  }, [boost, visible]);

  const code = reducedMotion() ? SNIPPETS[0] : SNIPPETS[typed.line].slice(0, typed.chars);

  return (
    <div ref={root} className={`scene mx-auto w-full max-w-[420px] ${boost ? "scene-boost" : ""} ${visible ? "" : "scene-paused"}`}>
      <div className="overflow-hidden rounded-3xl border-2 border-ink bg-ink shadow-[10px_10px_0_0_theme(colors.ink)]">
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Ilustración en pixel art de Miguel programando de noche mientras llueve">
            <defs>
              <clipPath id="glass">
                <polygon points={WINDOW_LEFT} />
                <polygon points={WINDOW_RIGHT} />
              </clipPath>
              <clipPath id="hand-back"><polygon points={HAND_BACK} /></clipPath>
              <clipPath id="hand-front"><polygon points={HAND_FRONT} /></clipPath>
              <radialGradient id="glow">
                <stop offset="0" stopColor="#9fd8ff" stopOpacity="0.5" />
                <stop offset="1" stopColor="#9fd8ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <image href="/profile.webp" width={W} height={H} />
            <g clipPath="url(#glass)">
              {rain && DROPS.map((d, i) => (
                <rect key={i} className="drop" x={d.x} y={20} width={2} height={18} fill="#cfe4ff" opacity={0.5} style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.duration}s` }} />
              ))}
              {flash > 0 && <rect key={flash} className="lightning" x={190} y={30} width={430} height={360} fill="#eef5ff" />}
            </g>
            <ellipse className="glow" cx={590} cy={600} rx={200} ry={230} fill="url(#glow)" style={{ mixBlendMode: "screen" }} />
            <g className="hand"><image href="/profile.webp" width={W} height={H} clipPath="url(#hand-back)" /></g>
            <g className="hand hand-2"><image href="/profile.webp" width={W} height={H} clipPath="url(#hand-front)" /></g>
          </svg>

          <button className="hotspot" style={{ left: "24%", top: "5%", width: "56%", height: "33%" }} onClick={() => { setFlash((f) => f + 1); setRain((r) => !r); }} aria-label={rain ? "Parar la lluvia" : "Hacer llover"} />
          <button className="hotspot" style={{ left: "38%", top: "38%", width: "25%", height: "36%" }} onClick={() => say("me")} aria-label="Saludar a Miguel" />
          <button className="hotspot" style={{ left: "3%", top: "74%", width: "23%", height: "24%" }} onClick={() => say("cat")} aria-label="Acariciar al gato" />
          <button className="hotspot" style={{ left: "42%", top: "75%", width: "9%", height: "16%" }} onClick={() => say("cola")} aria-label="La gaseosa" />

          {bubble && (
            <span className="bubble pointer-events-none absolute w-max max-w-[60%] rounded-xl rounded-bl-none bg-paper px-3 py-2 text-xs font-semibold text-ink shadow-lg" style={{ left: `${BUBBLES[bubble].x}%`, top: `${BUBBLES[bubble].y}%` }}>
              {BUBBLES[bubble].text}
            </span>
          )}
          <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ink" />
            Abierto a oportunidades
          </span>
        </div>
        <div className="h-11 overflow-hidden whitespace-pre border-t border-paper/10 px-4 font-mono text-xs leading-[2.75rem] text-paper" aria-hidden>
          <span className="text-paper/40">$ </span>{code}<span className="caret">▌</span>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-ink/60">Toca la ventana, el gato o a mí. Y prueba a escribir con tu teclado.</p>
    </div>
  );
}
