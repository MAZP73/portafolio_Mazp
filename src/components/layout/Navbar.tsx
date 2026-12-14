import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { NAV, PROFILE, SOCIALS } from "../../data/content";
import { lockScroll, scrollToId } from "../../lib/motion";
import Logo from "../ui/Logo";
import Roll from "../ui/Roll";
import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    lockScroll(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between p-4 md:px-8">
        <button onClick={() => go("inicio")} aria-label="MAZP, ir al inicio" className="flex items-center gap-2 rounded-lg bg-paper/90 px-2 py-1 leading-none text-ink backdrop-blur">
          <Logo className="h-9 w-12" />
          <span className="display block text-2xl max-[359px]:hidden">MAZP</span>
        </button>
        <div className="flex gap-2">
          <a href={PROFILE.cv} download className="group flex h-11 items-center gap-2 rounded-lg border border-paper/40 bg-ink px-4 text-sm font-bold text-paper">
            <Download size={16} /> <Roll text="CV" />
          </a>
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-ink bg-paper"
          >
            <span className={`h-0.5 w-5 bg-ink transition ${open ? "translate-y-1 rotate-45" : "translate-x-1"}`} />
            <span className={`h-0.5 w-5 bg-ink transition ${open ? "-translate-y-1 -rotate-45" : "-translate-x-1"}`} />
          </button>
        </div>
      </header>

      <div className={`menu fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-8 pt-24 text-paper md:px-16 ${open ? "menu-open" : ""}`} inert={!open}>
        <nav className="flex flex-col">
          {NAV.map((item, i) => (
            <button key={item.id} onClick={() => go(item.id)} className="menu-item group display w-fit text-left text-[12vw] leading-[0.95] hover:text-muted-inverse md:text-[10vh]" style={{ transitionDelay: open ? `${0.15 + i * 0.05}s` : "0s" }}>
              <Roll text={item.label} />
            </button>
          ))}
        </nav>
        <div className="flex flex-wrap gap-6 text-sm">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-muted-inverse hover:underline">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
