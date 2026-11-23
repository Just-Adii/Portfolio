"use client";

import { useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn, pad } from "@/lib/utils";
import { InterfaceSpotlight } from "./InterfaceSpotlight";

const STICKY_MQ = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Sticky storytelling for one project: the interface stays put on the
 * right while the narrative beats scroll past on the left; each beat
 * moves the focus frame. Phones and reduced motion get a plain sequence.
 */
export function ProjectWalkthrough({ project, caseStudy = true }: { project: Project; caseStudy?: boolean }) {
  const beats = project.walkthrough ?? [];
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STICKY_MQ, () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-beat]", root.current);
        const triggers = els.map((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setActive(i),
          }),
        );
        return () => triggers.forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!project.thumbnail || beats.length === 0) return null;
  const beat = beats[active];
  const links = (
    <div className="flex flex-wrap gap-x-8 gap-y-3">
      {caseStudy && <ArrowLink href={`/projects/${project.slug}`}>Explore case study</ArrowLink>}
      {project.liveUrl && <ArrowLink href={project.liveUrl}>Live demo</ArrowLink>}
      {project.githubUrl && <ArrowLink href={project.githubUrl}>Source</ArrowLink>}
    </div>
  );

  return (
    <div ref={root}>
      {/* Desktop with motion: sticky interface + scrolling beats. */}
      <div className="hidden grid-cols-12 gap-x-8 lg:motion-safe:grid">
        <ol className="col-span-4">
          {beats.map((b, i) => (
            <li
              key={b.label}
              data-beat
              className={cn(
                "flex min-h-[72svh] flex-col justify-center transition-opacity duration-500",
                active === i ? "opacity-100" : "opacity-30",
              )}
            >
              <p className="meta flex items-center gap-3 text-muted">
                <span className="tabular-nums text-ink">{pad(i + 1)}</span>
                <span aria-hidden className="h-px w-6 bg-current" />
                {b.label}
              </p>
              <h3 className="mt-5 max-w-[16ch] text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {b.title}
              </h3>
              <p className="mt-5 max-w-[38ch] leading-relaxed text-muted">{b.body}</p>
              {i === beats.length - 1 && <div className="mt-8">{links}</div>}
            </li>
          ))}
        </ol>
        <div className="col-span-8">
          <div className="sticky top-[calc(var(--nav-h)+10svh)]">
            <InterfaceSpotlight
              src={project.thumbnail}
              alt={`${project.title}, interface`}
              focus={beat.focus}
              annotation={beat.annotation}
            />
            <div className="meta mt-5 flex items-center justify-between text-muted">
              <span>{project.title}</span>
              <span className="flex gap-1.5" aria-hidden>
                {beats.map((b, i) => (
                  <span key={b.label} className={cn("h-px w-8 transition-colors duration-500", i === active ? "bg-ink" : "bg-line")} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Phones, tablets, reduced motion: image once, then the beats. */}
      <div className="lg:motion-safe:hidden">
        <ScrollReveal>
          <InterfaceSpotlight src={project.thumbnail} alt={`${project.title}, interface`} sizes="100vw" />
        </ScrollReveal>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {beats.map((b, i) => (
            <ScrollReveal key={b.label} as="li" delay={i * 0.06} className="border-t border-line pt-5">
              <p className="meta text-muted">
                <span className="tabular-nums text-ink">{pad(i + 1)}</span> · {b.label}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{b.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{b.body}</p>
            </ScrollReveal>
          ))}
        </ol>
        <div className="mt-10">{links}</div>
      </div>
    </div>
  );
}
