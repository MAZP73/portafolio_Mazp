import { useRef } from "react";
import { flushSync } from "react-dom";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { applyTheme, reveal } from "../../lib/theme";

const OPTIONS = [
  { value: "light", label: "Claro", Icon: Sun },
  { value: "dark", label: "Oscuro", Icon: Moon },
  { value: "system", label: "Sistema", Icon: Monitor },
] as const;

export default function ThemeToggle() {
  const [theme, setTheme] = useTheme();
  const menu = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.value === theme)!;

  return (
    <>
      <button popoverTarget="tema" aria-label={`Tema: ${current.label}. Cambiar`} className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink bg-paper">
        <current.Icon key={theme} size={18} className="theme-icon" />
      </button>
      {/* "popover" nativo: se cierra solo al tocar fuera o con Escape */}
      <div ref={menu} id="tema" popover="auto" className="inset-auto right-4 top-[4.5rem] m-0 w-40 rounded-xl border border-ink bg-paper p-1 text-ink md:right-8">
        {OPTIONS.map(({ value, label, Icon }) => (
          <button
            key={value}
            aria-pressed={theme === value}
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              menu.current!.hidePopover();
              const change = () => {
                applyTheme(value);
                flushSync(() => setTheme(value));
              };
              reveal(change, box.x + box.width / 2, box.y + box.height / 2);
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold ${theme === value ? "bg-ink text-paper" : ""}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
    </>
  );
}
