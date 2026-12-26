"use client";

import Image from "next/image";
import { useState } from "react";
import { withBasePath } from "@/lib/base-path";

type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function BeforeAfter({ before, after }: { before: Shot; after: Shot }) {
  const [value, setValue] = useState(50);

  return (
    <section id="before-after" className="mt-12">
      <h2 className="font-display text-3xl text-[var(--navy)]">Before and after</h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
        Drag the handle, or focus it and use the arrow keys, to compare the two screens.
      </p>

      <div className="relative mt-5 h-[32rem] overflow-hidden rounded-[1.5rem] bg-[var(--bg-warm)] sm:h-[40rem]">
        <Image
          src={withBasePath(after.src)}
          alt={after.alt}
          width={after.width}
          height={after.height}
          className="absolute inset-0 m-auto h-full w-auto max-w-full object-contain object-top"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Image
            src={withBasePath(before.src)}
            alt=""
            width={before.width}
            height={before.height}
            className="absolute inset-0 m-auto h-full w-auto max-w-full object-contain object-top"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${value}%` }} aria-hidden>
          <span className="absolute inset-y-0 -ml-px w-0.5 bg-[var(--navy)]" />
          <span className="absolute top-1/2 -ml-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--navy)] text-xs text-[#faf8f4]">
            ↔
          </span>
        </div>
      </div>
      <label className="mt-3 block text-sm text-[var(--ink-muted)]" htmlFor="before-after-range">
        Compare before and after
      </label>
      <input
        id="before-after-range"
        type="range"
        min={0}
        max={100}
        value={value}
        aria-valuetext={`${value}% before`}
        onChange={(event) => setValue(Number(event.target.value))}
        className="mt-2 w-full"
      />

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <figure className="rounded-[1.25rem] bg-[var(--bg-warm)] p-4">
          <figcaption className="text-sm font-semibold text-[var(--navy)]">Before</figcaption>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{before.caption}</p>
        </figure>
        <figure className="rounded-[1.25rem] bg-[var(--bg-warm)] p-4">
          <figcaption className="text-sm font-semibold text-[var(--navy)]">After</figcaption>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{after.caption}</p>
        </figure>
      </div>
    </section>
  );
}
