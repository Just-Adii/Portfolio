"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";
import { LABEL } from "./type";

const { afterimage } = about;
type Phase = "idle" | "looking" | "gone";

/**
 * Scene five. A real optical effect: look at the dot in a negative for long
 * enough and, when the picture is taken away, the eye supplies the positive.
 * Nothing moves or flashes; the image is simply removed once.
 */
export function Afterimage() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [left, setLeft] = useState(afterimage.seconds);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (phase !== "looking") return;
    const end = performance.now() + afterimage.seconds * 1000;
    const id = window.setInterval(() => {
      const remaining = Math.ceil((end - performance.now()) / 1000);
      if (remaining <= 0) setPhase("gone");
      else setLeft(remaining);
    }, 200);
    return () => window.clearInterval(id);
  }, [phase]);

  const start = () => {
    setLeft(afterimage.seconds);
    setPhase("looking");
    // Nothing but paper around the disc, the navigation bar included.
    section.current?.scrollIntoView({ block: "start" });
  };

  const gone = phase === "gone";
  const looking = phase === "looking";

  return (
    <section ref={section} aria-labelledby="afterimage-heading" data-tone="light" className="bg-[#fdfdfd]">
      <div className="container-page grid items-center gap-12 py-24 md:py-32 lg:min-h-svh lg:grid-cols-12 lg:gap-x-8 lg:py-20">
        <div
          className="relative mx-auto aspect-square w-[min(100%,34rem)] lg:col-span-7 lg:mx-0 lg:w-[min(100%,70svh)]"
        >
          {/* Removed in a single frame: a fade would blunt the effect. */}
          <div className={cn("absolute inset-0 overflow-hidden rounded-full bg-[#020202]", gone && "invisible")}>
            <Image
              src="/images/about/portrait-negative.webp"
              alt={afterimage.alt}
              width={1448}
              height={1086}
              sizes="(min-width: 64rem) 60vw, 110vw"
              quality={90}
              className="absolute left-1/2 top-[6%] h-auto w-[126%] max-w-none -translate-x-1/2"
            />
          </div>
          <span aria-hidden className={cn("absolute inset-0 rounded-full border border-line", !gone && "opacity-0")} />
          {/* The dot sits on the bridge of the nose, where a gaze settles. */}
          <span aria-hidden className="absolute left-1/2 top-[49%] size-3.5 -translate-x-1/2 -translate-y-1/2">
            <span className={cn("absolute inset-0 rounded-full bg-accent", !gone && "ring-[3px] ring-[#fdfdfd]")} />
          </span>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <div aria-live="polite">
            <h2
              id="afterimage-heading"
              className="text-[clamp(2.25rem,4vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance"
            >
              {gone ? afterimage.doneHeading : looking ? afterimage.running : afterimage.heading}
            </h2>
            <p className={cn("mt-6 max-w-[32ch] text-balance text-[1.125rem] leading-[1.55] text-muted", looking && "invisible")}>
              {gone ? afterimage.done : afterimage.intro}
            </p>
          </div>
          <div className="mt-9 flex items-center gap-6">
            <button
              type="button"
              onClick={looking ? () => setPhase("idle") : start}
              className={cn(
                "inline-flex min-h-12 cursor-pointer items-center rounded-full border px-6 text-[0.9375rem] font-medium transition-colors duration-250",
                looking
                  ? "border-line text-muted hover:text-ink"
                  : "border-ink bg-ink text-bg hover:bg-[color-mix(in_srgb,var(--ink)_82%,var(--bg))]",
              )}
            >
              {looking ? afterimage.stop : gone ? afterimage.again : afterimage.start}
            </button>
            {looking && (
              <span className={cn(LABEL, "tabular-nums text-muted")} role="timer" aria-live="off">
                {left}s
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
