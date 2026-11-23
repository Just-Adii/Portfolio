"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { journey } from "@/data/journey";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { DarkSection } from "@/components/motion/ScrollTheme";
import { Brackets } from "@/components/narrative/FocusFrame";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EASE_OUT, cn } from "@/lib/utils";

const STICKY_MQ = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * ACT V: THE HUMAN SIDE. A calm visual journal. On desktop a framed panel
 * stays still while the chapters scroll past; its index and keyword change
 * with the active chapter. The page eases to charcoal around it (the one
 * global theme controller, ScrollTheme).
 */
export function VisualJournal({
  index = "04",
  detailed = false,
  showLink = true,
}: {
  index?: string;
  detailed?: boolean;
  showLink?: boolean;
}) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STICKY_MQ, () => {
        const triggers = gsap.utils.toArray<HTMLElement>("[data-chapter]", root.current).map((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => self.isActive && setActive(i),
          }),
        );
        return () => triggers.forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const chapter = journey[active];

  return (
    <DarkSection aria-labelledby="journal-heading" className="mt-36 bg-bg py-28 text-ink md:mt-56 md:py-44">
      <div ref={root} className="container-page">
        <SectionLabel index={index} label="My journey" />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-x-8">
          <AnimatedHeading
            id="journal-heading"
            lines={["Still figuring", "things out."]}
            secondary="outline"
            className="text-[clamp(2.75rem,6vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em] lg:col-span-8"
          />
          <ScrollReveal delay={0.15} className="flex flex-col justify-end gap-6 lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">And finding interesting things along the way.</p>
            {showLink && <ArrowLink href="/about">More about me</ArrowLink>}
          </ScrollReveal>
        </div>

        <div className="mt-20 grid gap-x-8 lg:mt-28 lg:grid-cols-12">
          {/* Sticky visual panel (desktop with motion). */}
          <div className="hidden lg:col-span-5 lg:motion-safe:block">
            <div className="sticky top-[calc(var(--nav-h)+12svh)] aspect-[4/5] w-full">
              <span className="absolute inset-0 text-ink/70">
                <Brackets arm={20} />
              </span>
              <div className="absolute inset-6 flex flex-col justify-between">
                <p className="meta flex justify-between text-muted">
                  <span>Journal</span>
                  <span className="tabular-nums">
                    {chapter.index} / 0{journey.length}
                  </span>
                </p>
                <div className="relative h-[55%] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={chapter.index}
                      className="absolute inset-0 flex flex-col justify-end"
                      initial={{ opacity: 0, y: 40, clipPath: "inset(100% 0% 0% 0%)" }}
                      animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.65, ease: EASE_OUT }}
                    >
                      <span className="text-outline text-[clamp(6rem,13vw,13rem)] font-bold leading-[0.8] tracking-[-0.06em] tabular-nums">
                        {chapter.index}
                      </span>
                      <span className="mt-4 text-[clamp(2rem,3.4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                        {chapter.keyword}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex gap-2" aria-hidden>
                  {journey.map((c, i) => (
                    <span key={c.index} className="relative h-px flex-1 bg-line">
                      <motion.span
                        className="absolute inset-0 origin-left bg-ink"
                        initial={false}
                        animate={{ scaleX: i <= active ? 1 : 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Chapters. */}
          <ol className="lg:col-span-6 lg:col-start-7">
            {journey.map((c, i) => (
              <li
                key={c.index}
                data-chapter
                className={cn(
                  "border-t border-line py-10 transition-opacity duration-500 lg:flex lg:min-h-[62svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0",
                  "lg:motion-safe:opacity-30",
                  active === i && "lg:motion-safe:opacity-100",
                )}
              >
                <ScrollReveal>
                  <p className="meta flex items-center gap-3 text-muted">
                    <span className="tabular-nums text-ink">{c.index}</span>
                    <span aria-hidden className="h-px w-6 bg-current" />
                    {c.label}
                  </p>
                  <h3 className="mt-5 max-w-[20ch] text-[clamp(1.75rem,2.8vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                    {c.title}
                  </h3>
                  {c.place && <p className="meta mt-3 text-muted">{c.place}</p>}
                  <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">{c.body}</p>
                  {detailed && c.detail && <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">{c.detail}</p>}
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </DarkSection>
  );
}
