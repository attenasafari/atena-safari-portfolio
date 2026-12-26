import Image from "next/image";
import Link from "next/link";
import { getHomeCases } from "@/data/cases";
import { withBasePath } from "@/lib/base-path";

const previews: Record<string, { src: string; alt: string; tone: string; wide?: boolean }> = {
  "moving-price-checkout": {
    src: "/cases/achareh-moving-calculator/after-realtime-price.png",
    alt: "Moving calculator after the redesign, with the estimated cost kept on screen",
    tone: "#f3e6de",
  },
  "achareh-my-desk": {
    src: "/cases/achareh-my-desk/my-desk-hub.png",
    alt: "My Desk hub on the Achareh expert app",
    tone: "#dce8e2",
  },
  "achareh-customer-home": {
    src: "/cases/achareh-customer-home/after-home-categories.png",
    alt: "Achareh customer home after the redesign",
    tone: "#e7f4f1",
  },
  "achareh-design-system": {
    src: "/cases/achareh-design-system/brandbook-color-system.png",
    alt: "Expert color roles from the Achareh design system",
    tone: "#f5f1e8",
    wide: true,
  },
};

export function FeaturedCases() {
  const cases = getHomeCases();

  return (
    <section id="work" className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] py-16">
      <h2 className="display text-4xl text-[var(--navy)] sm:text-5xl">Selected work</h2>
      <p className="mt-4 max-w-2xl text-[var(--ink-muted)]">
        Moving calculator, My Desk, customer home, the design system, expert messages, and 780.IR.
      </p>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {cases.map((study) => {
          const preview = previews[study.slug];
          return (
            <li key={study.slug}>
              <Link href={`/work/${study.slug}`} className="work-card surface block h-full overflow-hidden bg-[var(--bg-elevated)]">
                <div className="relative flex h-80 items-end justify-center overflow-hidden" style={{ background: preview?.tone ?? "#f5f1e8" }}>
                  {preview ? (
                    <Image
                      src={withBasePath(preview.src)}
                      alt={preview.alt}
                      width={900}
                      height={700}
                      className={preview.wide ? "work-shot h-full w-full object-cover object-center" : "work-shot h-[94%] w-auto object-contain object-top"}
                    />
                  ) : study.slug === "achareh-expert-messages" ? (
                    <div className="flex h-full flex-col justify-center gap-3 px-6">
                      <p className="text-sm text-[var(--ink-muted)]">Sorry, this request isn’t available right now.</p>
                      <p className="font-display text-xl text-[var(--navy)]">Your colleagues working on this project, maybe another time :)</p>
                    </div>
                  ) : (
                    <div className="flex h-full items-end px-6 pb-6">
                      <p className="font-display text-3xl text-[var(--navy)]">Screens are not shown under NDA.</p>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-[var(--navy)]">{study.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{study.summary}</p>
                  <p className="mt-4 text-sm font-semibold text-[var(--ocean)]">{study.outcomeTeaser}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
