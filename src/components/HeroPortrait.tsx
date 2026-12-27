"use client";

import Image from "next/image";
import { useRef } from "react";
import { withBasePath } from "@/lib/base-path";

export function HeroPortrait() {
  const frameRef = useRef<HTMLElement>(null);

  function onMove(event: React.PointerEvent<HTMLElement>) {
    const node = frameRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = node.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    node.style.setProperty("--tilt-x", `${(-y * 3.2).toFixed(2)}deg`);
    node.style.setProperty("--tilt-y", `${(x * 4).toFixed(2)}deg`);
  }

  function onLeave() {
    const node = frameRef.current;
    if (!node) return;
    node.style.setProperty("--tilt-x", "0deg");
    node.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div className="flex justify-center lg:justify-end">
      <figure
        ref={frameRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="hero-portrait-tilt m-0 w-full max-w-[280px] sm:max-w-[300px] lg:max-w-[23.25rem]"
        style={{
          ["--tilt-x" as string]: "0deg",
          ["--tilt-y" as string]: "0deg",
        }}
      >
        <div className="hero-portrait-float relative aspect-[3/4] overflow-hidden rounded-[1.4rem] border border-[#e6d9c8] bg-[#F8F5EE] shadow-[0_16px_36px_rgba(19,38,48,0.10)]">
          <Image
            src={withBasePath("/assets/atena-hero-collage.jpg")}
            alt="Illustrated editorial collage portrait of Atena Safari"
            fill
            preload
            sizes="(max-width: 1023px) 300px, 372px"
            className="object-contain object-center"
          />
        </div>
      </figure>
    </div>
  );
}
