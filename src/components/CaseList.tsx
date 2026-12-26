import Link from "next/link";
import { getChildCases, getWorkListEntries, type CaseStudy } from "@/data/cases";

function CaseRow({ study, nested = false }: { study: CaseStudy; nested?: boolean }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className={`block rounded-[1.35rem] bg-[var(--bg-warm)] p-5 transition-transform hover:-translate-y-0.5 ${nested ? "bg-[var(--bg-elevated)]" : ""}`}
    >
      <p className="text-sm font-medium text-[var(--ocean)]">{study.eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl text-[var(--navy)]">{study.title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">{study.summary}</p>
      <p className="mt-3 text-sm font-semibold text-[var(--navy)]">{study.outcomeTeaser}</p>
    </Link>
  );
}

export function CaseList() {
  const entries = getWorkListEntries();
  return (
    <div className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-20">
      <ul className="space-y-4">
        {entries.map((study) => (
          <li key={study.slug}>
            <CaseRow study={study} />
            {study.kind === "overview" ? (
              <ul className="mt-3 space-y-3 pl-4">
                {getChildCases(study.slug).map((child) => (
                  <li key={child.slug}>
                    <CaseRow study={child} nested />
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
