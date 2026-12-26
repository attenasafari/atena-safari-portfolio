"use client";

import { useState } from "react";

const chapters = [
  {
    id: "research",
    title: "Frame and research",
    body: "I plan and run interviews, surveys, moderated and unmoderated usability tests, and personas. On Achareh I also use Metabase for A/B tests and funnel analysis, so a redesign starts from where people actually drop.",
    drawing: "research",
  },
  {
    id: "systems",
    title: "Systems and craft",
    body: "I own and scale the design system for both Achareh audiences: component library, tokens, and documentation. White text contrast on the expert colors was checked against WCAG 2.1. The same system kept 500+ service landing pages in 8 categories consistent.",
    drawing: "systems",
  },
  {
    id: "ship",
    title: "Ship with engineering",
    body: "I work with product managers, business analysts, engineers, QA, and marketing. Frontend engineers implement the system with me. n8n automates funnel reporting, and AI tools cover routine design tasks.",
    drawing: "ship",
  },
  {
    id: "lead",
    title: "Lead and mentor",
    body: "At Achareh I am the hands-on Product Design Lead of a 2-person design team. I set up design workflows, design reviews, and quality standards, and I still work in the research, flows, and UI. I also mentor on ADPList.",
    drawing: "lead",
  },
] as const;

function Drawing({ kind }: { kind: (typeof chapters)[number]["drawing"] }) {
  if (kind === "research") {
    return (
      <svg viewBox="0 0 220 140" className="h-36 w-full" aria-hidden>
        <rect x="16" y="24" width="120" height="88" rx="16" fill="#f3e6de" />
        <path className="micro-draw" d="M36 78 C58 48, 78 96, 112 58" fill="none" stroke="#00789A" strokeWidth="3" />
        <circle cx="168" cy="70" r="28" fill="#00BFA5" />
        <circle cx="168" cy="70" r="12" fill="#faf8f4" />
      </svg>
    );
  }
  if (kind === "systems") {
    return (
      <svg viewBox="0 0 220 140" className="h-36 w-full" aria-hidden>
        <rect x="24" y="28" width="52" height="52" rx="12" fill="#09314A" />
        <rect x="86" y="28" width="52" height="52" rx="12" fill="#00789A" />
        <rect x="148" y="28" width="52" height="52" rx="12" fill="#00BFA5" />
        <path className="micro-draw" d="M40 108 H184" stroke="#09314A" strokeWidth="3" />
      </svg>
    );
  }
  if (kind === "ship") {
    return (
      <svg viewBox="0 0 220 140" className="h-36 w-full" aria-hidden>
        <circle cx="48" cy="70" r="18" fill="#09314A" />
        <circle cx="110" cy="70" r="18" fill="#00789A" />
        <circle cx="172" cy="70" r="18" fill="#00BFA5" />
        <path className="micro-draw" d="M66 70 H92 M128 70 H154" stroke="#09314A" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 140" className="h-36 w-full" aria-hidden>
      <circle cx="78" cy="62" r="22" fill="#09314A" />
      <circle cx="128" cy="62" r="22" fill="#00789A" />
      <path className="micro-draw" d="M52 108 C78 88, 128 88, 160 108" fill="none" stroke="#00BFA5" strokeWidth="4" />
    </svg>
  );
}

export function HowIWork() {
  const [active, setActive] = useState(0);

  return (
    <section id="how-i-work" className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] py-16">
      <h2 className="display text-4xl text-[var(--navy)] sm:text-5xl">How I work</h2>
      <p className="mt-4 max-w-2xl text-[var(--ink-muted)]">
        Research, the design system, shipping with the team, and leading the two designers at Achareh.
      </p>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="How I work">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            type="button"
            role="tab"
            aria-selected={active === index}
            className="how-tab rounded-full bg-[var(--bg-warm)] px-4 py-2 text-sm font-semibold text-[var(--navy)]"
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
          >
            {chapter.title}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4">
        {chapters.map((chapter, index) => (
          <article
            key={chapter.id}
            className="how-panel rounded-[1.5rem] bg-[var(--bg-warm)] p-5 sm:p-7"
            data-active={active === index ? "true" : "false"}
          >
            <div className="grid items-center gap-6 md:grid-cols-[1fr_16rem]">
              <div>
                <h3 className="font-display text-3xl text-[var(--navy)]">{chapter.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-[var(--ink)]">{chapter.body}</p>
              </div>
              <Drawing kind={chapter.drawing} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
