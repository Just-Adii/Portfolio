import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DetailHeader, NextLink } from "@/components/layout/DetailHeader";
import { ProjectWalkthrough } from "@/components/showcase/ProjectWalkthrough";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getAdjacentProject, getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata(project.title, project.description, `/projects/${project.slug}`);
}

/** A chapter opening: letter, name, hairline. Renders nothing if empty. */
function Chapter({ letter, name, children }: { letter: string; name: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <section aria-label={name} className="container-page pt-24 md:pt-36">
      <ScrollReveal>
        <p className="meta flex items-center gap-3 border-t border-line pt-5 text-muted">
          <span className="text-ink">{letter}</span>
          <span aria-hidden className="h-px w-6 bg-current" />
          {name}
        </p>
      </ScrollReveal>
      <div className="pt-10 md:pt-14">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getAdjacentProject(project.slug);
  const placeholder = project.status === "placeholder";
  const idx = pad(project.id, 3);
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);
  const links = (
    <div className="flex flex-wrap gap-x-8 gap-y-4">
      {project.liveUrl && <ArrowLink href={project.liveUrl}>Live demo</ArrowLink>}
      {project.githubUrl && <ArrowLink href={project.githubUrl}>Source on GitHub</ArrowLink>}
    </div>
  );
  const [mainChallenge, ...otherChallenges] = project.challenges ?? [];

  return (
    <article>
      <DetailHeader
        backHref="/projects"
        backLabel="All projects"
        eyebrow={`Project ${idx} · ${project.category}`}
        status={placeholder ? "In progress" : undefined}
        title={project.title}
        summary={project.description}
        facts={[
          ...(project.year ? [{ label: "Year", value: project.year }] : []),
          { label: "Type", value: project.category },
          ...(project.technologies.length ? [{ label: "Stack", value: project.technologies.join(", ") }] : []),
        ]}
        actions={hasLinks ? links : undefined}
      />

      <ScrollReveal className="container-page pt-16 md:pt-24">
        <ParallaxMedia amount={8} className="aspect-[4/3] bg-bg-warm md:aspect-[16/8]">
          {project.thumbnail ? (
            <Image src={project.thumbnail} alt={`${project.title}, preview`} fill sizes="100vw" className="object-cover object-top" />
          ) : (
            <PlaceholderFrame index={idx} label={project.category} note="Preview coming soon" />
          )}
        </ParallaxMedia>
      </ScrollReveal>

      {placeholder ? (
        <Chapter letter="—" name="Status">
          <p className="max-w-[40ch] text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[-0.02em]">
            This is a reserved slot for the next project I build. It&apos;ll be documented here once there&apos;s
            something working to show.
          </p>
        </Chapter>
      ) : (
        <>
          {/* A: the idea, one large statement and the problem beside it. */}
          <Chapter letter="A" name="The idea">
            {(project.overview || project.problem) && (
              <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
                {project.overview && (
                  <ScrollReveal className="md:col-span-8">
                    <p className="text-[clamp(1.75rem,3.4vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em] text-balance">
                      {project.overview}
                    </p>
                  </ScrollReveal>
                )}
                {project.problem && (
                  <ScrollReveal delay={0.1} className="md:col-span-4 md:self-end">
                    <p className="meta text-muted">Why it exists</p>
                    <p className="prose-body mt-3">{project.problem}</p>
                  </ScrollReveal>
                )}
              </div>
            )}
          </Chapter>

          {/* B: the process, the walkthrough, the approach, the decisions. */}
          <Chapter letter="B" name="The process">
            {(project.walkthrough?.length || project.approach || project.decisions?.length) && (
              <div className="flex flex-col gap-20">
                {project.walkthrough?.length ? <ProjectWalkthrough project={project} caseStudy={false} /> : null}
                <div className="grid gap-12 md:grid-cols-12 md:gap-x-8">
                  {project.approach && (
                    <ScrollReveal className="md:col-span-5">
                      <p className="meta text-muted">Approach</p>
                      <p className="prose-body mt-3">{project.approach}</p>
                    </ScrollReveal>
                  )}
                  {project.decisions?.length ? (
                    <ScrollReveal delay={0.1} className="md:col-span-6 md:col-start-7">
                      <p className="meta text-muted">Decisions</p>
                      <ol className="mt-3">
                        {project.decisions.map((d, i) => (
                          <li key={d} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-line py-4 first:border-t-0">
                            <span className="meta pt-1 tabular-nums text-muted">{pad(i + 1)}</span>
                            <span className="leading-relaxed">{d}</span>
                          </li>
                        ))}
                      </ol>
                    </ScrollReveal>
                  ) : null}
                </div>
              </div>
            )}
          </Chapter>

          {/* C: the challenge, one large, the rest quieter. */}
          <Chapter letter="C" name="The challenge">
            {mainChallenge && (
              <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
                <ScrollReveal className="md:col-span-8">
                  <p className="text-[clamp(1.75rem,3.4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-balance">
                    {mainChallenge}
                  </p>
                </ScrollReveal>
                {otherChallenges.length > 0 && (
                  <ScrollReveal delay={0.1} className="md:col-span-4 md:self-end">
                    <p className="meta text-muted">Also</p>
                    {otherChallenges.map((c) => (
                      <p key={c} className="prose-body mt-3">
                        {c}
                      </p>
                    ))}
                  </ScrollReveal>
                )}
              </div>
            )}
          </Chapter>

          {/* D: the result. */}
          <Chapter letter="D" name="The result">
            {(project.outcome || hasLinks) && (
              <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
                {project.outcome && (
                  <ScrollReveal className="md:col-span-7">
                    <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[-0.025em]">{project.outcome}</p>
                  </ScrollReveal>
                )}
                <ScrollReveal delay={0.1} className="flex flex-col gap-6 md:col-span-4 md:col-start-9 md:self-end">
                  {project.technologies.length > 0 && (
                    <p className="leading-relaxed text-muted">{project.technologies.join(" · ")}</p>
                  )}
                  {hasLinks && links}
                </ScrollReveal>
              </div>
            )}
          </Chapter>

          {/* E: only when there's a genuine reflection to share. */}
          <Chapter letter="E" name="What I learned">
            {project.lessons && <p className="prose-body max-w-[60ch] text-lg">{project.lessons}</p>}
          </Chapter>
        </>
      )}

      {project.images?.length ? (
        <div className="container-page flex flex-col gap-10 pt-24">
          {project.images.map((img) => (
            <ScrollReveal key={img.src}>
              <figure>
                <div className="relative aspect-[16/10] bg-bg-warm">
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-cover" />
                </div>
                {img.caption && <figcaption className="meta mt-3 text-muted">{img.caption}</figcaption>}
              </figure>
            </ScrollReveal>
          ))}
        </div>
      ) : null}

      {next && next.slug !== project.slug && (
        <NextLink href={`/projects/${next.slug}`} label="Next project" title={next.title} />
      )}
    </article>
  );
}
