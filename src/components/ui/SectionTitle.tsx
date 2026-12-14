interface SectionTitleProps {
  children: string;
  accent: string;
  id?: string;
  size?: "md" | "lg";
  reveal?: boolean;
}

/* Título de sección: una parte en mayúsculas y otra en cursiva. */
export default function SectionTitle({ children, accent, id, size = "lg", reveal = true }: SectionTitleProps) {
  return (
    <h2 id={id} data-reveal={reveal || undefined} className={`display text-[12.5vw] leading-[0.9] sm:text-6xl ${size === "lg" ? "md:text-8xl" : "md:text-7xl"}`}>
      {children} <span className="font-serif font-normal normal-case italic text-neutral-500">{accent}</span>
    </h2>
  );
}
