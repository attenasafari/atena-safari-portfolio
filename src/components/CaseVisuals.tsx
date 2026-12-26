import Image from "next/image";
import type { CaseVisual } from "@/data/cases";
import { withBasePath } from "@/lib/base-path";

type CaseVisualsProps = {
  visuals: CaseVisual[];
  caption?: string;
  title?: string;
};

export function CaseVisuals({ visuals, caption, title = "Before → after" }: CaseVisualsProps) {
  const cols = visuals.length >= 3 ? "md:grid-cols-3" : visuals.length === 2 ? "md:grid-cols-2" : "md:grid-cols-1";

  return (
    <section id="visuals" aria-labelledby="visuals-heading" className="mt-12">
      <h2 id="visuals-heading" className="font-display text-3xl text-[var(--navy)]">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">{caption ?? "Product screens from the case."}</p>
      <ol className={`mt-6 grid gap-5 ${cols}`}>
        {visuals.map((visual) => (
          <li
            key={visual.src}
            className={`overflow-hidden rounded-[1.35rem] bg-[var(--bg-warm)] ${visual.layout === "wide" ? "md:col-span-full" : ""}`}
          >
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <span className="text-sm font-semibold text-[var(--navy)]">{visual.label}</span>
              {visual.state ? <span className="text-sm text-[var(--ink-soft)]">{visual.state}</span> : null}
            </div>
            <div className={`mx-auto px-4 pb-2 ${visual.layout === "wide" ? "max-w-5xl" : "max-w-[20rem]"}`}>
              <Image
                src={withBasePath(visual.src)}
                alt={visual.alt}
                width={visual.width}
                height={visual.height}
                className="h-auto w-full rounded-xl"
                sizes={visual.layout === "wide" ? "(max-width: 768px) 90vw, 900px" : "(max-width: 768px) 90vw, 320px"}
              />
            </div>
            <p className="px-4 py-3 text-sm leading-relaxed text-[var(--ink-muted)]">{visual.caption}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
