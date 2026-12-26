"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Build shared empathy across the team",
    body: "I bring PMs, engineers, and analysts into user conversations—not just designers. When the whole team hears customers and service experts directly, every trade-off gets sharper and what we ship gets better.",
  },
  {
    title: "Align on the problem before touching solutions",
    body: "Before anyone opens Figma or debates screens, we agree on the actual problem we're solving. Handing a team a preset solution kills ownership; giving everyone space to understand the problem unlocks much better work.",
  },
  {
    title: "Pull ideas from the whole room",
    body: "Strong ideas rarely come from one person working in isolation. I run quick sketching and critique sessions with designers, engineers, and PMs so we explore wider options early instead of anchoring on the first one.",
  },
  {
    title: "Prototype just enough to test with real users",
    body: "I build the smallest prototype that makes an idea feel real, then put it in front of representative users. The goal is honest feedback on the concept and flow, not a polished presentation.",
  },
  {
    title: "Iterate, measure, and go round again",
    body: "The first release is rarely the final answer. I track real adoption and drop-off after launch, learn from both users and the team, and tighten the next pass—each cycle gets faster and more accurate.",
  },
] as const;

function padStep(index: number) {
  return String(index + 1).padStart(2, "0");
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HowIWork() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const frame = useRef(0);
  const lockUntil = useRef(0);

  const updateActive = useCallback(() => {
    if (window.innerWidth < 900) return;
    if (performance.now() < lockUntil.current) return;

    const viewportCenter = window.innerHeight / 2;
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;

    stepRefs.current.forEach((node, index) => {
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const mid = rect.top + rect.height / 2;
      const dist = Math.abs(mid - viewportCenter);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });

    setActive((current) => {
      if (current === best) return current;
      const currentNode = stepRefs.current[current];
      if (!currentNode) return best;
      const rect = currentNode.getBoundingClientRect();
      const currentDist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
      // Hold the current step until another is clearly closer, so the rail never flickers.
      return bestDist + 28 < currentDist ? best : current;
    });
  }, []);

  const goToStep = useCallback((index: number) => {
    const node = stepRefs.current[index];
    if (!node) return;
    setActive(index);
    lockUntil.current = performance.now() + 800;
    node.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, [updateActive]);

  const activeStep = steps[active];

  return (
    <section id="how-i-work" className="how-band">
      <div className="how-inner">
        <h2 className="display text-4xl text-[var(--navy)] sm:text-5xl">How I work</h2>
        <p className="how-lead">
          Involve users early and often. Learn from real behavior, then iterate.
        </p>

        <div className="how-layout">
          <ol className="how-steps">
            {steps.map((step, index) => {
              const number = padStep(index);
              const isActive = active === index;
              return (
                <li
                  key={step.title}
                  id={`how-step-${number}`}
                  ref={(node) => {
                    stepRefs.current[index] = node;
                  }}
                  className="how-step"
                  data-active={isActive ? "true" : "false"}
                >
                  <button
                    type="button"
                    className="how-step-btn"
                    onClick={() => goToStep(index)}
                    aria-current={isActive ? "step" : undefined}
                  >
                    <span className="how-inline-num" aria-hidden="true">
                      {number}/
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="how-rail">
            <div className="how-sticky">
              <span key={active} className="how-giant" aria-hidden="true">
                {padStep(active)}
              </span>
              <div className="how-pills" role="group" aria-label="How I work steps">
                {steps.map((step, index) => {
                  const number = padStep(index);
                  return (
                    <button
                      key={step.title}
                      type="button"
                      className="how-pill"
                      data-active={index === active ? "true" : "false"}
                      data-done={index <= active ? "true" : "false"}
                      aria-label={`Go to step ${number}`}
                      aria-current={index === active ? "step" : undefined}
                      onClick={() => goToStep(index)}
                    />
                  );
                })}
              </div>
              <p className="how-rail-title">{activeStep.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
