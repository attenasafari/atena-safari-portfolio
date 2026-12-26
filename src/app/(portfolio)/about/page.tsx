import Link from "next/link";
import { CareerTimeline } from "@/components/CareerTimeline";
import { HowIWork } from "@/components/HowIWork";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { withBasePath } from "@/lib/base-path";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About — Atena Safari",
  description:
    "Product Design Lead with 8+ years of experience. Istanbul, Türkiye · Open to remote (EMEA/Global).",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" description={site.summary} />
      <div className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)]">
        <p className="text-lg text-[var(--navy)]">{site.location}</p>
        <a href={withBasePath(site.resumePath)} className="btn mt-4">Download resume</a>
      </div>
      <HowIWork />
      <CareerTimeline />
      <section className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-16">
        <h2 className="font-display text-3xl text-[var(--navy)]">Focus</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {site.skills.map((skill) => (
            <li key={skill} className="rounded-[1.15rem] bg-[var(--bg-warm)] px-4 py-3 text-[var(--ink)]">{skill}</li>
          ))}
        </ul>
        <p className="mt-8 text-[var(--ink-muted)]">
          Prefer LinkedIn?{" "}
          <Link href={site.links.linkedin} className="font-medium text-[var(--navy)] underline decoration-[var(--mint)] underline-offset-4" target="_blank" rel="noopener noreferrer">
            Connect there
          </Link>
          .
        </p>
      </section>
    </>
  );
}
