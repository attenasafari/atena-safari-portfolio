import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdoptionBars } from "@/components/AdoptionBars";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CaseVisuals } from "@/components/CaseVisuals";
import { MessagingTone } from "@/components/MessagingTone";
import { TokenPlayground } from "@/components/TokenPlayground";
import {
  caseStudies,
  getCaseBySlug,
  getChildCases,
  getSiblingCases,
} from "@/data/cases";
import { withBasePath } from "@/lib/base-path";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseBySlug(slug);
  if (!study) return { title: "Case study" };
  return pageMetadata({
    title: `${study.title} — Atena Safari`,
    description: `${study.summary} Atena Safari, Product Design Lead.`,
    path: `/work/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseBySlug(slug);
  if (!study) notFound();

  const children = study.kind === "overview" ? getChildCases(study.slug) : [];
  const siblings = getSiblingCases(study);
  const parent = study.parentSlug ? getCaseBySlug(study.parentSlug) : null;
  const before = study.visuals?.find((visual) => visual.label === "Before");
  const after = study.visuals?.find((visual) => visual.label.startsWith("After"));
  const heroVisual = study.visuals?.[1] ?? study.visuals?.[0];

  const topLevel = caseStudies.filter((c) => !c.parentSlug);
  const index = topLevel.findIndex((c) => c.slug === study.slug);
  const prev = !study.parentSlug && index > 0 ? topLevel[index - 1] : null;
  const next =
    !study.parentSlug && index < topLevel.length - 1 ? topLevel[index + 1] : null;

  return (
    <article className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-20 pt-4">
      <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[var(--ink-muted)]">
        <Link href="/work" className="hover:text-[var(--navy)]">← All work</Link>
        {parent ? (
          <>
            <span aria-hidden>/</span>
            <Link href={`/work/${parent.slug}`} className="hover:text-[var(--navy)]">{parent.title}</Link>
          </>
        ) : null}
      </div>

      <header className="mt-6">
        <p className="text-sm font-medium text-[var(--ocean)]">{study.eyebrow}</p>
        <h1 className="display mt-3 max-w-4xl text-5xl text-[var(--navy)] sm:text-6xl">{study.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--ink)]">{study.summary}</p>
        {study.company === "Achareh" ? (
          <p className="mt-4 max-w-3xl leading-relaxed text-[var(--ink-muted)]">{site.acharehContext}</p>
        ) : null}
      </header>

      <section aria-labelledby="glance-heading" className="mt-8 rounded-[1.5rem] bg-[var(--bg-warm)] p-5 sm:p-6">
        <h2 id="glance-heading" className="font-display text-2xl text-[var(--navy)]">At a glance</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-[var(--ink-soft)]">Role</dt>
            <dd className="mt-1 font-medium text-[var(--navy)]">{study.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--ink-soft)]">Context</dt>
            <dd className="mt-1 font-medium text-[var(--navy)]">
              {study.company} · {study.timeframe}
              {study.tags.length > 0 ? ` · ${study.tags.join(", ")}` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--ink-soft)]">Headline outcomes</dt>
            <dd className="mt-1 font-medium text-[var(--navy)]">
              {study.metrics && study.metrics.length > 0
                ? study.metrics.map((metric) => `${metric.label} ${metric.value}`).join(" · ")
                : study.outcomeTeaser}
            </dd>
          </div>
        </dl>
      </section>

      {heroVisual ? (
        <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-[var(--bg-warm)]">
          <Image
            src={withBasePath(heroVisual.src)}
            alt={heroVisual.alt}
            width={heroVisual.width}
            height={heroVisual.height}
            className="mx-auto h-auto max-h-[32rem] w-auto"
            priority
          />
        </div>
      ) : null}

      {study.metrics && study.metrics.length > 0 ? (
        <section aria-label="Outcomes" className="mt-10">
          <h2 className="font-display text-3xl text-[var(--navy)]">Outcomes</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {study.metrics.map((metric) => (
              <li key={metric.label} className="rounded-[1.25rem] bg-[var(--bg-warm)] p-4">
                <p className="text-sm text-[var(--ink-soft)]">{metric.label}</p>
                <p className="mt-2 font-display text-3xl text-[var(--navy)]" title={metric.hint}>{metric.value}</p>
                {metric.hint ? <p className="mt-1 text-sm text-[var(--ink-muted)]">{metric.hint}</p> : null}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
            Data shown is mock and results are shown as percentages due to NDA.
          </p>
          {study.adoptionTable ? (
            <AdoptionBars caption={study.adoptionTable.caption} rows={study.adoptionTable.rows} />
          ) : null}
        </section>
      ) : null}

      {before && after ? <BeforeAfter before={before} after={after} /> : null}

      {study.slug === "achareh-design-system" ? (
        <div className="-mx-[var(--page-pad)]">
          <TokenPlayground heading="Try the two audiences" />
        </div>
      ) : null}

      {study.visuals && study.visuals.length > 0 ? (
        <CaseVisuals visuals={study.visuals} caption={study.visualsNote} title={study.visualsTitle ?? "Visuals"} />
      ) : null}

      {study.messaging ? <MessagingTone chapter={study.messaging} /> : null}

      {children.length > 0 ? (
        <section className="mt-12">
          <h2 className="font-display text-3xl text-[var(--navy)]">Cases in this series</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {children.map((child) => (
              <li key={child.slug}>
                <Link href={`/work/${child.slug}`} className="block h-full rounded-[1.35rem] bg-[var(--bg-warm)] p-5">
                  <p className="font-display text-2xl text-[var(--navy)]">{child.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{child.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_15rem]">
        <div className="space-y-8">
          {study.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="font-display text-3xl text-[var(--navy)]">{section.title}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-[var(--ink)]">{section.body}</p>
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-4 max-w-3xl space-y-2">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex gap-3 text-[var(--ink-muted)]">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ocean)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <aside className="h-fit lg:sticky lg:top-6">
          <p className="font-display text-xl text-[var(--navy)]">In this case</p>
          <ol className="mt-3 space-y-2 text-sm">
            {before && after ? (
              <li><a href="#before-after" className="text-[var(--ink-muted)] hover:text-[var(--navy)]">Before and after</a></li>
            ) : null}
            {study.visuals && study.visuals.length > 0 ? (
              <li><a href="#visuals" className="text-[var(--ink-muted)] hover:text-[var(--navy)]">Visuals</a></li>
            ) : null}
            {study.messaging ? (
              <li><a href="#messaging-tone" className="text-[var(--ink-muted)] hover:text-[var(--navy)]">Messaging and tone</a></li>
            ) : null}
            {study.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-[var(--ink-muted)] hover:text-[var(--navy)]">{section.title}</a>
              </li>
            ))}
          </ol>
          {siblings.length > 0 ? (
            <div className="mt-6">
              <p className="text-sm font-semibold text-[var(--navy)]">Also in Achareh Expert</p>
              <ul className="mt-2 space-y-2 text-sm">
                {siblings.map((sib) => (
                  <li key={sib.slug}>
                    <Link href={`/work/${sib.slug}`} className="text-[var(--ink-muted)] hover:text-[var(--navy)]">{sib.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {study.closingNote ? (
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">{study.closingNote}</p>
      ) : null}

      {(prev || next) && (
        <nav aria-label="Adjacent cases" className="mt-14 flex flex-col gap-3 border-t border-[var(--line)] pt-8 sm:flex-row sm:justify-between">
          {prev ? (
            <Link href={`/work/${prev.slug}`} className="rounded-[1.15rem] bg-[var(--bg-warm)] px-5 py-4">
              <span className="block text-sm text-[var(--ink-soft)]">Previous</span>
              <span className="font-display text-lg text-[var(--navy)]">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/work/${next.slug}`} className="rounded-[1.15rem] bg-[var(--bg-warm)] px-5 py-4 text-right">
              <span className="block text-sm text-[var(--ink-soft)]">Next</span>
              <span className="font-display text-lg text-[var(--navy)]">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      )}
    </article>
  );
}
