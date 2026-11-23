import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/data/site";

/** Section C: tools as plain typographic lists. No bars, no percentages. */
export function Skills() {
  return (
    <section aria-labelledby="skills-heading" className="container-page pt-32 md:pt-48">
      <SectionHeader
        id="skills-heading"
        index="C"
        label="Skills & tools"
        title={["Tools I use,", "tools I'm learning."]}
      />
      <div className="grid gap-y-12 pt-14 md:grid-cols-3 md:gap-x-8 md:pt-20">
        {skillGroups.map((group, i) => (
          <ScrollReveal key={group.title} delay={i * 0.08} className="border-t border-ink pt-5">
            <h3 className="meta flex justify-between">
              {group.title}
              <span className="tabular-nums text-muted">{String(group.items.length).padStart(2, "0")}</span>
            </h3>
            {group.note && <p className="mt-2 text-sm text-muted">{group.note}</p>}
            <ul className="mt-6 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug tracking-[-0.02em]">
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

/** Section E: education, stated plainly. */
export function Education() {
  return (
    <section aria-labelledby="edu-heading" className="container-page pt-32 md:pt-48">
      <SectionHeader id="edu-heading" index="E" label="Education" title={["Where I'm", "studying."]} />
      <ScrollReveal className="grid gap-6 pt-14 md:grid-cols-12 md:gap-x-8 md:pt-20">
        <p className="text-[clamp(2rem,4.4vw,4.25rem)] font-semibold leading-none tracking-[-0.04em] md:col-span-7">
          {siteConfig.university}
        </p>
        <dl className="grid grid-cols-2 gap-6 self-end md:col-span-4 md:col-start-9">
          <div>
            <dt className="meta text-muted">Programme</dt>
            <dd className="mt-2">{siteConfig.degree}</dd>
          </div>
          <div>
            <dt className="meta text-muted">Year</dt>
            <dd className="mt-2">{siteConfig.year}</dd>
          </div>
        </dl>
      </ScrollReveal>
    </section>
  );
}
