import Link from "next/link";
import { HeroIllustration } from "@/components/HeroIllustration";
import { site } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

const headlineMetrics = [
  {
    text: "Search bar usage +80%",
    context: "Customer home",
    href: "/work/achareh-customer-home",
  },
  {
    text: "Moving calculator adoption 2% → 18%, checkout drop-off −5% (checkout via the moving calculator)",
    context: "Moving calculator",
    href: "/work/moving-price-checkout",
  },
  {
    text: "My Desk average feature adoption up to 40%",
    context: "My Desk",
    href: "/work/achareh-my-desk",
  },
];

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-8 pt-4">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-medium text-[var(--ocean)]">8+ yrs · {site.location}</p>
          <h1 className="display mt-3 text-[clamp(3rem,7vw,5.4rem)] text-[var(--navy)]">
            {site.name}
          </h1>
          <p className="mt-3 font-display text-2xl italic text-[var(--ocean)] sm:text-3xl">{site.role}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink)]">
            I lead design for Achareh’s customer app and expert app. The work is search, pricing, and a shared system both sides can use.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={withBasePath(site.resumePath)} className="btn">Download resume</a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost">{site.email}</a>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-[var(--navy)]">
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--mint)] underline-offset-4">LinkedIn</a>
            <a href={site.links.adplist} target="_blank" rel="noopener noreferrer" className="underline decoration-[var(--mint)] underline-offset-4">ADPList</a>
            <Link href="/work" className="underline decoration-[var(--mint)] underline-offset-4">See the work</Link>
          </p>
        </div>
        <HeroIllustration />
      </div>

      <ul className="mt-10 grid gap-3 md:grid-cols-3">
        {headlineMetrics.map((metric) => (
          <li key={metric.href}>
            <Link href={metric.href} className="block h-full rounded-[1.5rem] bg-[#f3efe6] px-5 py-4 transition-transform hover:-translate-y-0.5">
              <span className="text-sm font-medium text-[var(--ocean)]">{metric.context}</span>
              <span className="mt-2 block font-display text-xl leading-snug text-[var(--navy)]">{metric.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
