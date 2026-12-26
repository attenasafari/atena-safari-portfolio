"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const items = [
  ...site.experience.map((job) => ({
    key: job.company,
    dates: job.dates,
    title: `${job.role}, ${job.company}`,
    body: job.blurb,
    href: undefined as string | undefined,
  })),
  {
    key: "adplist",
    dates: "Mentor",
    title: "Design mentor, ADPList",
    body: "I mentor product designers on ADPList.",
    href: site.links.adplist,
  },
];

export function CareerTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const update = () => {
      const box = node.getBoundingClientRect();
      const view = window.innerHeight;
      const raw = (view * 0.65 - box.top) / Math.max(box.height, 1);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="timeline" className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] py-16">
      <h2 className="display text-4xl text-[var(--navy)] sm:text-5xl">Where the work happened</h2>
      <p className="mt-4 max-w-2xl text-[var(--ink-muted)]">
        Roles and dates from the resume. Achareh is the current one.
      </p>
      <ol
        ref={ref}
        className="relative mt-8 space-y-6 pl-8"
        style={{ ["--timeline-progress" as string]: `${Math.round(progress * 100)}%` }}
      >
        <span className="timeline-rail" aria-hidden>
          <span className="timeline-progress" />
        </span>
        {items.map((item) => (
          <li key={item.key} className="relative rounded-[1.35rem] bg-[var(--bg-warm)] p-5">
            <span className="absolute -left-[1.7rem] top-6 h-3 w-3 rounded-full bg-[var(--ocean)]" aria-hidden />
            <p className="text-sm font-medium text-[var(--ocean)]">{item.dates}</p>
            <h3 className="mt-1 font-display text-2xl text-[var(--navy)]">{item.title}</h3>
            <p className="mt-2 max-w-3xl text-[var(--ink-muted)]">{item.body}</p>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-[var(--navy)] underline decoration-[var(--mint)] underline-offset-4">
                adplist.org/mentors/atena-safari
              </a>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
