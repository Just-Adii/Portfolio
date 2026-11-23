import { CinematicGallery } from "@/components/showcase/CinematicGallery";
import { DarkStage } from "@/components/showcase/DarkStage";
import { InTheMaking } from "@/components/showcase/InTheMaking";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { publishedWorks, works } from "@/data/works";

/**
 * ACT III: CREATION. A charcoal "screening room". With published work it
 * becomes a cinematic gallery; until then, an honest "In the making" scene.
 * The switch is automatic: publish a work in src/data/works.ts.
 */
export function SelectedWorks() {
  const showcase = publishedWorks.filter((w) => w.featured !== false && w.thumbnail);

  return (
    <DarkStage aria-labelledby="works-heading" className="py-28 md:py-40">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="02" label="Selected works" />
            <AnimatedHeading
              id="works-heading"
              lines={["Ideas in motion."]}
              className="mt-6 text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-none tracking-[-0.035em]"
            />
          </div>
          {showcase.length > 0 && <ArrowLink href="/works">All works</ArrowLink>}
        </div>

        <div className="pt-16 md:pt-24">
          {showcase.length > 0 ? <CinematicGallery works={showcase} /> : <InTheMaking works={works} />}
        </div>
      </div>
    </DarkStage>
  );
}
