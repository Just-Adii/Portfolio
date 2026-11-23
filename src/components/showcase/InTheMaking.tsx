"use client";

import { useInView } from "motion/react";
import { createRef, useEffect, useRef, useState } from "react";
import type { Work } from "@/data/works";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, pad } from "@/lib/utils";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TrackingFocusFrame } from "@/components/narrative/FocusFrame";

/** Light-table positions for up to three reserved slots, by shape. */
const SLOT: Record<Work["shape"], string> = {
  landscape: "left-0 top-[4%] w-[50%] aspect-[4/3]",
  portrait: "right-[4%] top-0 w-[30%] aspect-[4/5]",
  wide: "bottom-0 left-[18%] w-[70%] aspect-[21/9]",
};

/**
 * The honest empty state for creative work: reserved frames on a light
 * table, the focus frame moving between them. Nothing here pretends to
 * be finished work.
 */
export function InTheMaking({ works }: { works: Work[] }) {
  const slots = works.slice(0, 3);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const table = useRef<HTMLDivElement>(null);
  const [refs] = useState(() => [0, 1, 2].map(() => createRef<HTMLDivElement>()));
  const inView = useInView(table, { margin: "-20% 0px -20% 0px" });
  const reduced = useReducedMotion();

  // Drift between slots while visible; hover/focus takes over.
  useEffect(() => {
    if (!inView || paused || reduced || slots.length < 2) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % slots.length), 2800);
    return () => window.clearInterval(id);
  }, [inView, paused, reduced, slots.length]);

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-x-8">
      <div className="flex flex-col justify-between gap-12 lg:col-span-4">
        <ScrollReveal>
          <p className="text-[clamp(2.75rem,5vw,4.75rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em]">
            In the <span className="text-outline">making.</span>
          </p>
          <p className="mt-6 max-w-[30ch] text-lg leading-relaxed text-muted">Some ideas are still finding their form.</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ul className="border-t border-line" onMouseLeave={() => setPaused(false)}>
            {slots.map((w, i) => (
              <li key={w.slug} className="border-b border-line">
                <button
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onFocus={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onBlur={() => setPaused(false)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className="grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-baseline gap-2 py-4 text-left"
                >
                  <span className="meta tabular-nums text-muted">{pad(i + 1)}</span>
                  <span
                    className={cn(
                      "text-lg font-medium tracking-[-0.01em] transition-colors duration-300",
                      active === i ? "text-ink" : "text-muted",
                    )}
                  >
                    {w.category}
                  </span>
                  <span className="meta text-muted">Slot reserved</span>
                </button>
              </li>
            ))}
          </ul>
          <ArrowLink href="/works" className="mt-8">
            Browse the works page
          </ArrowLink>
        </ScrollReveal>
      </div>

      {/* Primary: the light table. */}
      <ScrollReveal delay={0.15} className="lg:col-span-7 lg:col-start-6">
        <div ref={table} className="relative aspect-[4/3] w-full">
          {slots.map((w, i) => (
            <div
              key={w.slug}
              ref={refs[i]}
              className={cn(
                "absolute border transition-[border-color,background-color] duration-500",
                SLOT[w.shape],
                active === i ? "border-ink/40 bg-ink/[0.04]" : "border-ink/12 bg-transparent",
              )}
            >
              <span className="meta absolute left-3 top-3 text-[0.6rem] text-muted">{w.disciplines.join(" · ")}</span>
              <span className="meta absolute bottom-3 left-3 text-[0.6rem] tabular-nums text-muted">
                {pad(i + 1)} / {w.title}
              </span>
              {/* Crosshair: the centre of a frame not yet composed. */}
              <span
                aria-hidden
                className={cn(
                  "absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500",
                  active === i ? "opacity-70" : "opacity-0",
                )}
              >
                <span className="absolute left-1/2 top-0 h-full w-px bg-ink" />
                <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
              </span>
            </div>
          ))}
          <TrackingFocusFrame container={table} target={refs[active] ?? refs[0]} focusKey={active} padding={10} arm={16} className="text-ink" />
        </div>
        <p className="meta mt-6 flex justify-between text-muted">
          <span>Awaiting first frame</span>
          <span className="tabular-nums">
            {pad(active + 1)} / {pad(slots.length)}
          </span>
        </p>
      </ScrollReveal>
    </div>
  );
}
