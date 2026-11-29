import Link from "next/link";
import { NameHighlight } from "@/components/NameHighlight";
import { typeDuration } from "@/lib/type-timing";
import { Keycap } from "@/components/Keycap";
import { KeycapCta } from "@/components/KeycapCta";
import { FloatingWidget } from "@/components/FloatingWidget";
import { site } from "@/data/site";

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

const portfolioLetters = "PORTFOLIO".split("");
const portfolioColors = [
  "var(--accent-coral)",
  "var(--accent-amber)",
  "var(--accent-lime)",
  "var(--accent-mint)",
  "var(--accent-sky)",
  "var(--accent-pink)",
  "var(--accent-coral)",
  "var(--accent-amber)",
  "var(--accent-lime)",
];

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-5.5rem)] flex-col items-center justify-center px-[var(--page-pad)] pb-16 pt-4">
      <div className="relative z-[1] mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="font-[family-name:var(--font-fredoka)] text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
          Hi, I&apos;m <NameHighlight name={site.name} />
        </p>
        <p className="mt-4 font-[family-name:var(--font-fredoka)] text-xl font-semibold text-[var(--ink)] sm:text-2xl">
          {site.role}
        </p>
        <p className="mt-3 text-base text-[var(--ink-muted)] sm:text-lg">{site.location}</p>
        <p className="mt-3">
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-[var(--ink)] underline decoration-[var(--accent-pink)] underline-offset-4"
          >
            {site.email}
          </a>
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          I ship service platforms with research, systems, and a little tactile joy.
        </p>

        <ul className="mt-8 grid w-full gap-3 text-left sm:grid-cols-3">
          {headlineMetrics.map((metric) => (
            <li key={metric.href}>
              <Link
                href={metric.href}
                className="flex h-full flex-col rounded-[1.25rem] border-[2px] border-[var(--ink)] bg-[var(--bg-elevated)] px-4 py-3 shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-soft)]">
                  {metric.context}
                </span>
                <span className="mt-2 text-sm font-semibold leading-snug text-[var(--ink)]">
                  {metric.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div
          className="mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-3"
          aria-hidden
        >
          {portfolioLetters.map((letter, i) => (
            <Keycap
              key={`${letter}-${i}`}
              label={letter}
              color={portfolioColors[i]}
              press
              delayMs={typeDuration(site.name) + i * 420}
              size="row"
            />
          ))}
        </div>
        <p className="sr-only">Portfolio</p>

        <div className="mt-8 flex w-full justify-center">
          <KeycapCta href="/work" label="See the work" />
        </div>
        <div className="mt-8 flex w-full justify-center">
          <FloatingWidget
            href="/about"
            title="About Atena"
            meta="8+ yrs · Product Design Lead"
            accent="var(--accent-pink-soft)"
            delayClass="animate-float-delayed"
            icon={
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--ink)] font-[family-name:var(--font-fredoka)] text-sm font-semibold text-white">
                  AS
                </span>
                <span className="rounded-md bg-white/80 px-2 py-1 text-[10px] font-semibold text-[var(--ink)]">
                  Mentor
                </span>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
