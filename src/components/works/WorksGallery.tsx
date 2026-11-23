import type { Work } from "@/data/works";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WorkCard } from "./WorkCard";

/**
 * Asymmetric editorial grid. Placement follows each work's shape so the
 * rhythm stays curated as entries are added:
 *  landscape → 7 columns, portrait → 4 columns pushed down,
 *  wide → full width.
 */
const PLACEMENT: Record<Work["shape"], { cls: string; sizes: string }> = {
  landscape: { cls: "md:col-span-7", sizes: "(min-width: 768px) 58vw, 100vw" },
  portrait: { cls: "md:col-span-4 md:col-start-9 md:mt-[clamp(6rem,14vw,14rem)]", sizes: "(min-width: 768px) 33vw, 100vw" },
  wide: { cls: "md:col-span-12", sizes: "100vw" },
};

export function WorksGallery({ works }: { works: Work[] }) {
  return (
    <div className="grid gap-x-8 gap-y-16 md:grid-cols-12 md:gap-y-28">
      {works.map((work, i) => {
        const place = PLACEMENT[work.shape];
        return (
          <ScrollReveal key={work.slug} className={place.cls} y={40}>
            <WorkCard work={work} index={i} sizes={place.sizes} />
          </ScrollReveal>
        );
      })}
    </div>
  );
}
