import type { AdoptionRow } from "@/data/cases";

function pct(value: string): number {
  return Number.parseInt(value, 10) || 0;
}

export function AdoptionBars({ caption, rows }: { caption: string; rows: AdoptionRow[] }) {
  return (
    <div className="mt-6 rounded-[1.5rem] bg-[var(--bg-warm)] p-5">
      <h3 className="font-display text-2xl text-[var(--navy)]">Feature adoption</h3>
      <p className="mt-1 text-sm text-[var(--ink-muted)]">{caption}</p>
      <ul className="mt-5 space-y-4">
        {rows.map((row) => (
          <li key={row.feature}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-[var(--navy)]">{row.feature}</span>
              <span className="text-[var(--ink-muted)]">
                {row.before} → {row.after}
              </span>
            </div>
            <div className="mt-2 grid gap-1">
              <div className="h-2 rounded-full bg-[#fffdf9]">
                <div className="h-2 rounded-full bg-[#b7a48c]" style={{ width: `${Math.max(pct(row.before), 2)}%` }} />
              </div>
              <div className="h-2 rounded-full bg-[#fffdf9]">
                <div className="h-2 rounded-full bg-[var(--ocean)]" style={{ width: `${pct(row.after)}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
