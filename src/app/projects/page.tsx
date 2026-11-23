import { PageIntro } from "@/components/layout/PageIntro";
import { ClosingCTA } from "@/components/layout/ClosingCTA";
import { ProjectsList } from "@/components/projects/ProjectsList";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Projects",
  "Software projects by Aditya Prakash: ideas turned into working things, with notes on approach, decisions and lessons.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        index="03"
        label="Projects"
        title={["Ideas into", "working things"]}
        description="Exploring software engineering by building, experimenting, and solving problems."
      />
      <section aria-label="All projects" className="container-page pt-20 md:pt-28">
        <ProjectsList projects={projects} />
      </section>
      <ClosingCTA line="Have an idea that needs building?" />
    </>
  );
}
