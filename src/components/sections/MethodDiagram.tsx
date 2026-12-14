import { LAYERS, PIPELINE_STEPS, SCRUM_STEPS } from "../../data/method";

const ORBITS = [
  { name: "scrum", steps: SCRUM_STEPS, radius: 182, offset: 0, dashed: false },
  { name: "cicd", steps: PIPELINE_STEPS, radius: 246, offset: 36, dashed: true },
];
const SIZE = 520;
const pct = (n: number) => `${(n / SIZE) * 100}%`;

interface MethodDiagramProps {
  layer: number;
  step: number;
  onHover: (layer: number | null) => void;
}

/* Capas al centro, Scrum en el anillo interior y CI/CD en el exterior. */
export default function MethodDiagram({ layer, step, onHover }: MethodDiagramProps) {
  return (
    <div data-reveal className="md:col-span-2 xl:order-2 xl:col-span-1">
      <div aria-hidden className="orbit relative mx-auto aspect-square w-full max-w-[520px]">
        <span className="absolute hidden rounded-full border-2 border-dashed border-ink sm:block" style={{ inset: pct(14) }} />
        <span className="absolute hidden rounded-full border-2 border-ink sm:block" style={{ inset: pct(78) }} />
        <div className="core absolute">
          {[...LAYERS.keys()]
            .sort((a, b) => LAYERS[b].size - LAYERS[a].size)
            .map((i) => (
              <div
                key={LAYERS[i].name}
                onPointerEnter={() => onHover(i)}
                onPointerLeave={() => onHover(null)}
                className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 justify-center rounded-full border-2 border-ink font-mono font-bold transition-colors duration-500 ${i === layer ? "bg-ink text-paper" : "bg-paper"} ${LAYERS[i].name === "domain" ? "items-center" : "items-start pt-[3%]"}`}
                style={{ width: `${(LAYERS[i].size / 284) * 100}%`, aspectRatio: "1" }}
              >
                {LAYERS[i].name}
              </div>
            ))}
        </div>
        {ORBITS.map((orbit) =>
          orbit.steps.map((label, i) => {
            const angle = ((i * 72 + orbit.offset) * Math.PI) / 180;
            return (
              <span
                key={orbit.name + label}
                className={`absolute hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border-2 border-ink px-3 py-1.5 text-xs font-bold transition duration-300 sm:block ${orbit.dashed ? "border-dashed" : ""} ${i === step ? "scale-110 bg-ink text-paper" : "bg-paper"}`}
                style={{ left: pct(SIZE / 2 + orbit.radius * Math.sin(angle)), top: pct(SIZE / 2 - orbit.radius * Math.cos(angle)) }}
              >
                {label}
              </span>
            );
          }),
        )}
      </div>
      {/* En celular los anillos no caben: los pasos van en filas debajo del diagrama. */}
      <div aria-hidden className="mt-6 space-y-4 sm:hidden">
        {ORBITS.map((orbit) => (
          <div key={orbit.name}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">{orbit.name === "scrum" ? "Scrum" : "CI/CD"}</p>
            <div className="flex flex-wrap gap-2">
              {orbit.steps.map((label, i) => (
                <span key={label} className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-bold transition-colors ${orbit.dashed ? "border-dashed" : ""} ${i === step ? "bg-ink text-paper" : "bg-paper"}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
