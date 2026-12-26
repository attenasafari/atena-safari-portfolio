"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-[var(--content-max)] items-center justify-between gap-4 px-[var(--page-pad)] py-5">
      <Link href="/" className="whitespace-nowrap font-display text-lg tracking-tight text-[var(--navy)]">
        {site.name}
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap items-center justify-end gap-x-1 gap-y-2">
        {site.nav.map((item) => {
          const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
          const href = item.href.length > 1 ? item.href.replace(/\/$/, "") : item.href;
          const active = href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                active ? "bg-[var(--navy)] text-[#faf8f4]" : "text-[var(--ink-muted)] hover:bg-[var(--bg-warm)] hover:text-[var(--navy)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <a href={withBasePath(site.resumePath)} className="btn ml-1 min-h-9 px-3 py-1 text-sm">
          Download resume
        </a>
      </nav>
    </header>
  );
}
