"use client";

import { useMemo, useState } from "react";
import { contrastRatio, formatRatio } from "@/lib/contrast";

type Mode = "customer" | "expert";

const modes = {
  customer: {
    label: "Customer",
    note: "Main brand green #00BFA5, used here as the customer accent.",
    accent: "#00BFA5",
    surface: "#F3E6DE",
    button: "#00BFA5",
    buttonText: "#09314A",
    ink: "#09314A",
  },
  expert: {
    label: "Expert",
    note: "Expert Identity #09314A and Product Primary #00789A.",
    accent: "#00789A",
    surface: "#DCE8E2",
    button: "#00789A",
    buttonText: "#FFFFFF",
    ink: "#09314A",
  },
} as const;

const swatches = [
  { name: "Expert Identity", hex: "#09314A", role: "Backgrounds, splash, identity" },
  { name: "Product Primary", hex: "#00789A", role: "Buttons, active tabs, UI emphasis" },
  { name: "Main Brand / Logo", hex: "#00BFA5", role: "Logo only, locked to the main brand" },
];

export function TokenPlayground({ heading = "One design system, two audiences" }: { heading?: string }) {
  const [mode, setMode] = useState<Mode>("customer");
  const [pressed, setPressed] = useState(false);
  const current = modes[mode];

  const readouts = useMemo(
    () => [
      { pair: "White on #00BFA5", ratio: contrastRatio("#FFFFFF", "#00BFA5") },
      { pair: "#09314A on #00BFA5", ratio: contrastRatio("#09314A", "#00BFA5") },
      { pair: "White on #00789A", ratio: contrastRatio("#FFFFFF", "#00789A") },
      { pair: "White on #09314A", ratio: contrastRatio("#FFFFFF", "#09314A") },
    ],
    [],
  );

  return (
    <section id="tokens" className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] py-16">
      <h2 className="display text-4xl text-[var(--navy)] sm:text-5xl">{heading}</h2>
      <p className="mt-4 max-w-2xl text-[var(--ink-muted)]">
        Switch the audience and the preview follows the verified colors. The contrast figures are calculated from those hex values against WCAG 2.1.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Audience">
        {(Object.keys(modes) as Mode[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              mode === key ? "bg-[var(--navy)] text-[#faf8f4]" : "bg-[var(--bg-warm)] text-[var(--navy)]"
            }`}
          >
            {modes[key].label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">{current.note}</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.5rem] p-5 transition-colors duration-300" style={{ background: current.surface }}>
          <p className="text-sm font-medium" style={{ color: current.ink }}>{current.label} preview</p>
          <div className="mt-4 rounded-[1.25rem] bg-[#fffdf9] p-4">
            <p className="font-display text-2xl" style={{ color: current.ink }}>Moving</p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">A service card using the active audience colors. No price is shown here.</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--bg-warm)]">
              <div className="h-full w-2/3 rounded-full transition-colors duration-300" style={{ background: current.accent }} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-full px-4 py-2 text-sm font-semibold transition-transform"
              style={{
                background: current.button,
                color: current.buttonText,
                transform: pressed ? "translateY(2px) scale(0.98)" : undefined,
                filter: pressed ? "brightness(0.92)" : undefined,
              }}
              onPointerDown={() => setPressed(true)}
              onPointerUp={() => setPressed(false)}
              onPointerLeave={() => setPressed(false)}
            >
              Cancel order
            </button>
            <span className="rounded-full px-4 py-2 text-sm font-semibold opacity-45" style={{ background: current.button, color: current.buttonText }}>
              Cancel order
            </span>
          </div>
          <p className="mt-2 text-sm" style={{ color: current.ink }}>
            Default, hover, and pressed on the first button. The second is disabled. Sample label from Button V01.02.
          </p>
        </div>

        <div className="rounded-[1.5rem] bg-[var(--bg-warm)] p-5">
          <ul className="space-y-3">
            {swatches.map((swatch) => (
              <li key={swatch.hex} className="flex items-center gap-3">
                <span className="h-10 w-10 shrink-0 rounded-full" style={{ background: swatch.hex }} aria-hidden />
                <span>
                  <span className="block text-sm font-semibold text-[var(--navy)]">{swatch.name} {swatch.hex}</span>
                  <span className="block text-sm text-[var(--ink-muted)]">{swatch.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2 text-sm">
            {readouts.map((item) => {
              const pass = item.ratio >= 4.5;
              return (
                <li key={item.pair} className="flex items-baseline justify-between gap-3">
                  <span className="text-[var(--ink-muted)]">{item.pair}</span>
                  <span className="font-semibold text-[var(--navy)]">
                    {formatRatio(item.ratio)} · {pass ? "AA normal text" : "Below AA"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
