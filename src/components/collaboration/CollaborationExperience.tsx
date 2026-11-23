"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { collaborationAreas, type CollaborationArea } from "@/data/collaboration";
import { Brackets } from "@/components/narrative/FocusFrame";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT, cn, getContactHref } from "@/lib/utils";
import { BuildVisual, CreateVisual, ExperimentVisual } from "./CollaborationVisuals";

/** Frame proportions per direction: the frame itself reshapes on selection. */
const SHAPE: Record<CollaborationArea["id"], { width: string; pad: string }> = {
  build: { width: "100%", pad: "62.5%" },
  create: { width: "100%", pad: "52%" },
  experiment: { width: "68%", pad: "68%" },
};
const VISUAL = { build: BuildVisual, create: CreateVisual, experiment: ExperimentVisual };

/**
 * ACT VI: THE INVITATION. The visitor picks a direction; that choice
 * becomes the focal point: the frame reshapes, its visual and copy change.
 * Tabs are real buttons with arrow-key support.
 */
export function CollaborationExperience({ index = "05", as = "h2" }: { index?: string; as?: "h1" | "h2" }) {
  const [activeId, setActiveId] = useState<CollaborationArea["id"]>("build");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const uid = useId();
  const area = collaborationAreas.find((a) => a.id === activeId) ?? collaborationAreas[0];
  const Visual = VISUAL[area.id];
  const shape = SHAPE[area.id];
  const t = { duration: 0.5, ease: EASE_OUT };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = collaborationAreas.length;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActiveId(collaborationAreas[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="collab-heading" className="container-page pt-36 md:pt-56">
      <SectionLabel index={index} label="Collaboration" />
      <ScrollReveal>
        <p className="mt-10 text-lg text-muted md:text-xl">The next frame isn&apos;t mine alone.</p>
      </ScrollReveal>
      <AnimatedHeading
        id="collab-heading"
        as={as}
        lines={["What could", "we create?"]}
        secondary="outline"
        className="mt-4 text-[clamp(2.75rem,6.4vw,6.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em]"
      />

      <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
        {/* Choices */}
        <div className="lg:col-span-5">
          <div role="tablist" aria-label="Kinds of collaboration" className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:overflow-visible">
            {collaborationAreas.map((a, i) => {
              const on = a.id === activeId;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`${uid}-tab-${a.id}`}
                  aria-selected={on}
                  aria-controls={`${uid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActiveId(a.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "group flex shrink-0 cursor-pointer items-baseline gap-3 rounded-full border px-4 py-2.5 text-left transition-colors duration-300",
                    "lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-5",
                    on ? "border-ink bg-ink text-bg lg:bg-transparent lg:text-ink" : "border-line text-muted hover:text-ink",
                  )}
                >
                  <span className="meta hidden tabular-nums lg:inline">0{i + 1}</span>
                  <span
                    className={cn(
                      "font-semibold uppercase tracking-[-0.03em] transition-[font-size,transform] duration-500 ease-(--ease-out)",
                      "text-sm lg:text-[clamp(2.25rem,4vw,4rem)] lg:font-bold lg:leading-none lg:tracking-[-0.05em]",
                      !on && "lg:group-hover:translate-x-1.5",
                    )}
                  >
                    {a.title}
                  </span>
                  {on && (
                    <ArrowUpRight aria-hidden className="ml-auto hidden size-6 self-center lg:block" strokeWidth={1.5} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* The focus frame and the selected direction */}
        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${area.id}`} className="lg:col-span-7">
          <motion.div className="relative mx-auto" initial={false} animate={{ width: shape.width }} transition={t}>
            <span className="absolute -inset-3 z-10 text-ink md:-inset-4">
              <Brackets arm={18} />
            </span>
            <motion.div initial={false} animate={{ paddingBottom: shape.pad }} transition={t} className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={area.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mt-12 grid gap-8 md:grid-cols-2"
            >
              <p className="max-w-[30ch] text-xl leading-snug tracking-[-0.01em]">{area.summary}</p>
              <ul>
                {area.examples.map((ex) => (
                  <li key={ex} className="flex gap-3 border-t border-line py-3 text-[0.95rem] text-muted first:border-t-0 md:first:border-t">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                    {ex}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ScrollReveal className="mt-16 flex justify-center lg:mt-24">
        <MagneticButton
          href={getContactHref()}
          className="meta items-center gap-2 rounded-full border border-ink py-4 pl-6 pr-5 transition-colors duration-300 hover:bg-ink hover:text-bg"
        >
          Let&apos;s make something together
          <ArrowUpRight aria-hidden className="arrow arrow-ne size-4" strokeWidth={1.75} />
        </MagneticButton>
      </ScrollReveal>
    </section>
  );
}
