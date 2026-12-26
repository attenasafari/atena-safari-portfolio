"use client";

import { useRef } from "react";

export function HeroIllustration() {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = node.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 12;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 12;
    node.style.setProperty("--px", `${x}px`);
    node.style.setProperty("--py", `${y}px`);
  }

  function onLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--px", "0px");
    node.style.setProperty("--py", "0px");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative overflow-hidden rounded-[1.75rem] bg-[var(--bg-warm)] p-4 sm:p-6"
      style={{ ["--px" as string]: "0px", ["--py" as string]: "0px" }}
    >
      <svg
        viewBox="0 0 420 340"
        role="img"
        aria-label="Illustration of a customer side and an expert side connected by shared design tokens"
        className="h-auto w-full"
        style={{ transform: "translate(var(--px), var(--py))", transition: "transform 180ms ease-out" }}
      >
        <rect x="18" y="28" width="168" height="250" rx="28" fill="#f3e6de" />
        <rect x="234" y="28" width="168" height="250" rx="28" fill="#dce8e2" />
        <g className="illu-float">
          <circle cx="102" cy="92" r="28" fill="#00BFA5" />
          <rect x="58" y="138" width="88" height="12" rx="6" fill="#09314A" opacity="0.85" />
          <rect x="70" y="160" width="64" height="8" rx="4" fill="#09314A" opacity="0.35" />
          <rect x="62" y="196" width="80" height="36" rx="12" fill="#00BFA5" />
          <text x="102" y="219" textAnchor="middle" fill="#09314A" fontSize="11" fontFamily="Figtree, sans-serif">Customer</text>
        </g>
        <g className="illu-float-delayed">
          <circle cx="318" cy="92" r="28" fill="#09314A" />
          <rect x="274" y="138" width="88" height="12" rx="6" fill="#09314A" opacity="0.85" />
          <rect x="286" y="160" width="64" height="8" rx="4" fill="#09314A" opacity="0.35" />
          <rect x="278" y="196" width="80" height="36" rx="12" fill="#00789A" />
          <text x="318" y="219" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="Figtree, sans-serif">Expert</text>
        </g>
        <path className="illu-dash" d="M186 150 C210 120, 210 180, 234 150" fill="none" stroke="#00789A" strokeWidth="2" />
        <g className="illu-orbit">
          <circle cx="210" cy="118" r="5" fill="#00BFA5" />
          <circle cx="248" cy="168" r="4" fill="#00789A" />
          <circle cx="210" cy="218" r="5" fill="#09314A" />
          <circle cx="172" cy="168" r="4" fill="#00BFA5" />
        </g>
        <g className="illu-pulse" style={{ transformOrigin: "210px 168px" }}>
          <rect x="176" y="148" width="68" height="40" rx="12" fill="#faf8f4" stroke="#09314A" strokeWidth="1.5" />
          <circle cx="190" cy="168" r="6" fill="#00BFA5" />
          <circle cx="210" cy="168" r="6" fill="#00789A" />
          <circle cx="230" cy="168" r="6" fill="#09314A" />
        </g>
        <text x="102" y="312" textAnchor="middle" fill="#09314A" fontSize="12" fontFamily="Fraunces, serif">Find and book</text>
        <text x="318" y="312" textAnchor="middle" fill="#09314A" fontSize="12" fontFamily="Fraunces, serif">Take the job</text>
      </svg>
      <p className="mt-2 text-center text-sm text-[var(--ink-muted)]">
        Two sides of one marketplace, sharing the same tokens.
      </p>
    </div>
  );
}
