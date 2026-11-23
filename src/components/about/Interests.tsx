import { Brackets } from "@/components/narrative/FocusFrame";
import { CreativeVisual } from "@/components/narrative/CreativeVisual";
import { DevelopmentVisual } from "@/components/narrative/DevelopmentVisual";
import { ExplorationVisual } from "@/components/narrative/ExplorationVisual";
import { Rule } from "@/components/ui/Rule";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { currentlyExploring, disciplines } from "@/data/skills";

const VISUALS = [DevelopmentVisual, CreativeVisual, ExplorationVisual];

/**
 * Section B: the three threads, each with the same small visual used in the
 * homepage story, joined by one hairline so they read as one practice.
 */
export function WhatIDo() {
  return (
    <section aria-labelledby="what-heading" className="container-page pt-32 md:pt-48">
      <SectionHeader id="what-heading" index="B" label="What I do" title={["Three threads,", "one practice."]} />
      <div className="relative pt-14 md:pt-20">
        <span aria-hidden className="absolute inset-x-0 top-[calc(3.5rem+min(22vw,15rem)/2)] hidden h-px bg-line md:block md:top-[calc(5rem+min(22vw,15rem)/2)]" />
        <div className="relative grid gap-y-16 md:grid-cols-3 md:gap-x-8">
          {disciplines.map((d, i) => {
            const Visual = VISUALS[i];
            return (
              <ScrollReveal key={d.title} delay={i * 0.08}>
                <div className="relative grid h-[min(22vw,15rem)] min-h-48 place-items-center bg-bg">
                  <span className="absolute inset-0 text-ink/60">
                    <Brackets arm={12} />
                  </span>
                  <div className={i === 2 ? "w-[52%]" : "w-[80%]"}>
                    <Visual />
                  </div>
                </div>
                <p className="meta mt-8 tabular-nums text-muted">{d.index} /</p>
                <h3 className="mt-4 text-[clamp(2rem,3.4vw,3.25rem)] font-semibold uppercase leading-none tracking-[-0.04em]">
                  {d.title}
                </h3>
                <p className="mt-5 max-w-[34ch] leading-relaxed text-muted">{d.body}</p>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Section D: present-tense interests, as plain rows. */
export function CurrentlyExploring() {
  return (
    <section aria-labelledby="exploring-heading" className="container-page pt-32 md:pt-48">
      <SectionHeader
        id="exploring-heading"
        index="D"
        label="Currently exploring"
        title={["What I'm", "into right now."]}
        description="Interests, not specialisations. This list changes as I learn."
      />
      <ul className="pt-14 md:pt-20">
        {currentlyExploring.map((item, i) => (
          <li key={item.title}>
            <Rule />
            <ScrollReveal
              delay={i * 0.05}
              className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-x-8"
            >
              <h3 className="text-[clamp(1.375rem,2.2vw,2rem)] font-medium tracking-[-0.02em] md:col-span-6">
                {item.title}
              </h3>
              <p className="text-muted md:col-span-5 md:col-start-8">{item.detail}</p>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
