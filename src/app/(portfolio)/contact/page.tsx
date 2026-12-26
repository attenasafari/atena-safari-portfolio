import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Atena Safari",
  description:
    "Contact Atena Safari, Product Design Lead — email, LinkedIn, and ADPList. Istanbul, Türkiye · Open to remote (EMEA/Global).",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Email is the fastest way to reach me. LinkedIn and ADPList are open too."
      />
      <div className="mx-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] pb-20">
        <p className="text-[var(--navy)]">{site.location}</p>
        <ul className="mt-6 grid max-w-2xl gap-3">
          {[
            { label: "Email", value: site.email, href: `mailto:${site.email}` },
            { label: "LinkedIn", value: "linkedin.com/in/attena-safari", href: site.links.linkedin },
            { label: "ADPList", value: "adplist.org/mentors/atena-safari", href: site.links.adplist },
          ].map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block rounded-[1.35rem] bg-[var(--bg-warm)] px-5 py-4"
              >
                <span className="block text-sm text-[var(--ink-soft)]">{item.label}</span>
                <span className="mt-1 block font-display text-2xl text-[var(--navy)]">{item.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
