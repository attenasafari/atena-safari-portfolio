import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-[var(--content-max)] px-[var(--page-pad)] py-12">
      <div className="flex flex-col gap-6 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl tracking-tight text-[var(--navy)]">{site.name}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            {site.role} · {site.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--ink-muted)]">
          <Link href="/work" className="hover:text-[var(--navy)]">Work</Link>
          <Link href="/about" className="hover:text-[var(--navy)]">About</Link>
          <a href={`mailto:${site.email}`} className="hover:text-[var(--navy)]">{site.email}</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--navy)]">LinkedIn</a>
          <a href={site.links.adplist} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--navy)]">ADPList</a>
        </div>
      </div>
    </footer>
  );
}
