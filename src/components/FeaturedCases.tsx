import Link from "next/link";
import { getHomeCases } from "@/data/cases";

export function FeaturedCases() {
  const cases = getHomeCases();

  return (
    <section className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-16">
      <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-semibold tracking-tight">
        Selected work
      </h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {cases.map((study) => (
          <li key={study.slug}>
            <Link
              href={`/work/${study.slug}`}
              className="group flex h-full flex-col rounded-[1.5rem] border-[2.5px] border-[var(--ink)] bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-1"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                {study.eyebrow}
              </span>
              <span className="mt-2 font-[family-name:var(--font-fredoka)] text-2xl font-semibold tracking-tight">
                {study.title}
              </span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                {study.summary}
              </span>
              <span className="mt-4 text-sm font-medium text-[var(--ink)]">{study.outcomeTeaser}</span>
              <span className="mt-3 inline-flex text-sm font-semibold transition-transform group-hover:translate-x-1">
                Open case ↵
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
