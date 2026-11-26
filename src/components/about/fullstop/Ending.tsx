"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useRef, useState } from "react";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { about } from "@/data/about";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/utils";
import { Serif } from "./type";

const { ending } = about;

/**
 * Scene eight. The opening's composition with its disc now an open ring,
 * and the heading left without a full stop. The dot can be dragged (or
 * pressed) to the end of the sentence. It won't stay.
 */
export function Ending() {
  const slot = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const [refused, setRefused] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const home = () => {
    animate(x, 0, reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 });
    animate(y, 0, reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 });
  };

  const offsetToSlot = () => {
    const s = slot.current!.getBoundingClientRect();
    const d = dot.current!.getBoundingClientRect();
    return { dx: s.left + s.width / 2 - (d.left + d.width / 2), dy: s.top + s.height / 2 - (d.top + d.height / 2) };
  };

  const onDragEnd = () => {
    const { dx, dy } = offsetToSlot();
    if (Math.hypot(dx, dy) < 90) setRefused(true);
    home();
    // The click that follows a drag isn't a press.
    window.setTimeout(() => {
      dragged.current = false;
    }, 50);
  };

  const press = async () => {
    if (dragged.current) return;
    setRefused(true);
    if (reduced) return;
    const { dx, dy } = offsetToSlot();
    const options = { duration: 0.6, ease: EASE_OUT };
    await Promise.all([animate(x, x.get() + dx, options), animate(y, y.get() + dy, options)]);
    await new Promise((resolve) => window.setTimeout(resolve, 250));
    home();
  };

  return (
    <section aria-labelledby="ending-heading" data-tone="light" className="overflow-x-clip bg-[#fdfdfd]">
      <div className="container-page relative pb-24 pt-20 lg:min-h-svh lg:pb-32 lg:pt-[calc(var(--nav-h)+clamp(0.75rem,4.2svh,3.5rem))]">
        <ScrollReveal y={14}>
          <h2 id="ending-heading" className="fs-ending-heading relative z-10 w-fit whitespace-nowrap font-bold uppercase">
            <span className="block">{ending.heading.first} </span>
            <span className="text-outline relative block w-fit">
              {ending.heading.second}
              <span ref={slot} aria-hidden className="absolute -right-[0.26em] bottom-[0.14em] size-[0.17em] rounded-full" />
            </span>
          </h2>
        </ScrollReveal>

        <p aria-live="polite" className="mt-5 min-h-[1.2em] text-[clamp(2rem,4vw,4.5rem)] leading-[1.2] lg:mt-7">
          {refused && (
            <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
              <Serif>{ending.notYet}</Serif>
            </motion.span>
          )}
        </p>

        {/* The disc from the opening, opened. */}
        <div className="relative mx-auto mt-6 grid aspect-square w-[min(100%,23rem)] place-content-center justify-items-start gap-7 lg:absolute lg:left-[calc(75.5vw-(100vw-100%)/2)] lg:top-[62svh] lg:mx-0 lg:mt-0 lg:w-[min(43vw,68svh)] lg:-translate-x-1/2 lg:-translate-y-1/2">
          <span aria-hidden className="absolute inset-0 rounded-full border border-ink/25" />
          <ArrowLink href={ending.primary.href} className="relative min-h-11 text-[0.9375rem] lg:text-[1.0625rem]">
            {ending.primary.label}
          </ArrowLink>
          <ArrowLink
            href={ending.secondary.href}
            className="relative min-h-11 text-[0.9375rem] lg:text-[1.0625rem] text-muted transition-colors duration-250 hover:text-ink"
          >
            {ending.secondary.label}
          </ArrowLink>

          <motion.button
            ref={dot}
            type="button"
            aria-label={ending.dotLabel}
            drag
            dragMomentum={false}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={onDragEnd}
            onClick={press}
            style={{ x, y, touchAction: "none" }}
            whileHover={{ scale: 1.12 }}
            className="absolute left-[14.6%] top-[85.4%] z-20 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-grab place-items-center rounded-full active:cursor-grabbing"
          >
            <span className="size-[clamp(1.1rem,1.8vw,1.75rem)] rounded-full bg-accent" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
