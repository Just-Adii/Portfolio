import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn, pad } from "@/lib/utils";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

type Props = { project: Project; flip?: boolean };

/**
 * Editorial project row: a large preview on one side, an index, title,
 * description and stack on the other. Alternates sides with `flip`.
 */
export function ProjectCard({ project, flip = false }: Props) {
  const placeholder = project.status === "placeholder";
  const index = pad(project.id, 3);

  return (
    <article className="group/row">
      <Link
        href={`/projects/${project.slug}`}
        className="group grid items-end gap-8 md:grid-cols-12 md:gap-x-8"
        aria-label={`${project.title}${placeholder ? " (in progress)" : ""}: explore project`}
      >
        <ParallaxMedia
          amount={8}
          className={cn("aspect-[16/10] bg-bg-warm md:col-span-7", flip && "md:order-2 md:col-start-6")}
        >
          <div className="relative size-full transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.035]">
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt=""
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover object-top"
              />
            ) : (
              <PlaceholderFrame index={index} label={project.category} note="Preview coming soon" />
            )}
          </div>
        </ParallaxMedia>

        <div className={cn("flex flex-col md:col-span-5 md:pb-2", flip ? "md:order-1 md:pr-10" : "md:pl-10")}>
          <p className="meta flex items-center justify-between text-muted">
            <span className="tabular-nums">Project {index}</span>
            {project.year && <span className="tabular-nums">{project.year}</span>}
          </p>
          <h3 className="mt-6 text-[clamp(2rem,3.6vw,3.5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] transition-transform duration-400 ease-(--ease-out) group-hover:translate-x-1.5">
            {project.title}
          </h3>
          <p className="meta mt-3 text-muted">{project.category}</p>
          <p className="mt-6 max-w-[44ch] leading-relaxed text-muted">{project.description}</p>

          {project.technologies.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink/80" aria-label="Technologies">
              {project.technologies.map((t) => (
                <li key={t} className="after:ml-4 after:text-line after:content-['/'] last:after:content-none">
                  {t}
                </li>
              ))}
            </ul>
          )}

          <span className="meta mt-8 flex items-center gap-1.5 border-t border-line pt-5">
            {placeholder ? (
              <span className="text-muted">In the workshop</span>
            ) : (
              <>
                <span className="link-underline">Explore project</span>
                <ArrowUpRight aria-hidden className="arrow arrow-ne size-4" strokeWidth={1.5} />
              </>
            )}
          </span>
        </div>
      </Link>
    </article>
  );
}
