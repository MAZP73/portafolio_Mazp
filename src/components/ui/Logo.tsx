/* Logo de MAZP: un prompt de terminal con cursor que parpadea. */
export default function Logo({ className = "h-9 w-9", inverted = false }: { className?: string; inverted?: boolean }) {
  const box = inverted ? "fill-paper" : "fill-ink";
  const mark = inverted ? "stroke-ink" : "stroke-paper";
  return (
    <svg viewBox="0 12 100 76" aria-hidden className={className}>
      <rect x="4" y="12" width="92" height="76" rx="14" className={box} />
      <path d="M18 34l14 12-14 12" fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className={mark} />
      <rect x="40" y="56" width="22" height="7" className={`caret ${inverted ? "fill-ink" : "fill-paper"}`} />
    </svg>
  );
}
