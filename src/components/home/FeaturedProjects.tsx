import { ProjectWalkthrough } from "@/components/showcase/ProjectWalkthrough";
import { ProjectsList } from "@/components/projects/ProjectsList";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { featuredProjects } from "@/data/projects";

/**
 * ACT IV: THE THINKING. One project, walked through from idea to result.
 * Uses the first featured, published project that has a walkthrough;
 * falls back to the plain list if none does.
 */
export function FeaturedProjects() {
  const lead = featuredProjects.find((p) => p.status === "published" && p.thumbnail && p.walkthrough?.length);
  const rest = featuredProjects.filter((p) => p !== lead);

  return (
    <section aria-labelledby="projects-heading" className="container-page pt-32 md:pt-48">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-6">
          <SectionLabel index="03" label="Projects" />
          <AnimatedHeading
            id="projects-heading"
            lines={["Inside", "the build."]}
            secondary="muted"
            className="mt-8 text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          />
        </div>
        <p className="max-w-[36ch] self-end leading-relaxed text-muted lg:col-span-4 lg:col-start-9">
          Ideas becoming working things. Less about the screenshot, more about the thinking behind it.
        </p>
      </div>

      <div className="pt-14 md:pt-16">
        {lead ? <ProjectWalkthrough project={lead} /> : <ProjectsList projects={featuredProjects} />}
      </div>

      {lead && rest.length > 0 && (
        <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
          <p className="meta text-muted">
            Up next: {rest.map((p) => (p.status === "placeholder" ? `${p.title} (in the workshop)` : p.title)).join(", ")}
          </p>
          <ArrowLink href="/projects">All projects</ArrowLink>
        </div>
      )}
    </section>
  );
}
