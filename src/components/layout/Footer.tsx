import { PROFILE, SOCIALS } from "../../data/content";
import { scrollToId } from "../../lib/motion";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-24 text-paper md:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 text-sm text-paper/60">
        <p>© {new Date().getFullYear()} MAZP · {PROFILE.name}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-paper">{s.label}</a>
          ))}
          <button onClick={() => scrollToId("inicio")} className="whitespace-nowrap hover:text-paper">Volver arriba ↑</button>
        </div>
      </div>
    </footer>
  );
}
