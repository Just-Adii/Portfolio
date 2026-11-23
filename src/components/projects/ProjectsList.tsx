import type { Project } from "@/data/projects";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProjectCard } from "./ProjectCard";

export function ProjectsList({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-24 md:gap-36">
      {projects.map((project, i) => (
        <ScrollReveal key={project.slug} y={40}>
          <ProjectCard project={project} flip={i % 2 === 1} />
        </ScrollReveal>
      ))}
    </div>
  );
}
