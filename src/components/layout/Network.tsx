import { useEffect, useRef } from "react";
import { reducedMotion } from "../../lib/motion";

/* Fondo de red: nodos que flotan y se conectan entre sí y con el cursor. */
const LINK = 150;

export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = reducedMotion();
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0;
    let color = "";
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = color;
      nodes.forEach((n, i) => {
        if (!still) {
          n.x = (n.x + n.vx + w) % w;
          n.y = (n.y + n.vy + h) % h;
        }
        ctx.globalAlpha = 0.35;
        ctx.fillRect(n.x - 2, n.y - 2, 4, 4);
        for (let j = i + 1; j <= nodes.length; j++) {
          const o = j === nodes.length ? mouse : nodes[j];
          const d = Math.hypot(n.x - o.x, n.y - o.y);
          if (d >= LINK) continue;
          ctx.globalAlpha = (1 - d / LINK) * 0.25;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // La cantidad de nodos depende del tamaño de la pantalla.
      const count = Math.min(90, Math.round((w * h) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
      cancelAnimationFrame(frame);
      draw();
    };
    // El color sale del CSS del canvas, así sigue al tema.
    const paint = () => {
      color = getComputedStyle(canvas).color;
      if (!still) return;
      cancelAnimationFrame(frame);
      draw();
    };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    color = getComputedStyle(canvas).color;
    resize();
    window.addEventListener("themechange", paint);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("themechange", paint);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full text-ink" />;
}
