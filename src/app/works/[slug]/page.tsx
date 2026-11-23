import Image from "next/image";
import { notFound } from "next/navigation";
import { DetailBlock, DetailHeader, NextLink } from "@/components/layout/DetailHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getAdjacentWork, getWork, works } from "@/data/works";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return pageMetadata(work.title, work.summary, `/works/${work.slug}`);
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const index = works.indexOf(work);
  const next = getAdjacentWork(work.slug);
  const placeholder = work.status === "placeholder";

  return (
    <article>
      <DetailHeader
        backHref="/works"
        backLabel="All works"
        eyebrow={`Work ${pad(index + 1)} · ${work.category}`}
        status={placeholder ? "Coming soon" : undefined}
        title={work.title}
        summary={work.summary}
        facts={[
          { label: "Discipline", value: work.disciplines.join(", ") },
          ...(work.year ? [{ label: "Year", value: work.year }] : []),
          ...(work.tools?.length ? [{ label: "Tools", value: work.tools.join(", ") }] : []),
        ]}
        actions={work.externalUrl ? <ArrowLink href={work.externalUrl}>Watch the full piece</ArrowLink> : undefined}
      />

      <ScrollReveal className="container-page pt-16 md:pt-24">
        {work.video ? (
          <video
            src={work.video}
            poster={work.thumbnail}
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full bg-black"
          />
        ) : (
          <ParallaxMedia amount={8} className="aspect-[4/3] bg-bg-warm md:aspect-[16/8]">
            {work.thumbnail ? (
              <Image src={work.thumbnail} alt={`${work.title}, ${work.category}`} fill sizes="100vw" className="object-cover" />
            ) : (
              <PlaceholderFrame index={pad(index + 1)} label={work.disciplines.join(" · ")} />
            )}
          </ParallaxMedia>
        )}
      </ScrollReveal>

      <div className="container-page pt-20 md:pt-28">
        {placeholder ? (
          <DetailBlock index="01" title="Status">
            <p>
              This slot is reserved for an upcoming {work.category.toLowerCase()} piece. The project, the process behind
              it and what I learned will be written up here once it&apos;s finished.
            </p>
          </DetailBlock>
        ) : (
          <>
            <DetailBlock index="01" title="The idea">{work.summary && <p>{work.summary}</p>}</DetailBlock>
            <DetailBlock index="02" title="Creative process">{work.process && <p>{work.process}</p>}</DetailBlock>
            <DetailBlock index="03" title="Final result">{work.result && <p>{work.result}</p>}</DetailBlock>
            <DetailBlock index="04" title="What I learned">{work.lessons && <p>{work.lessons}</p>}</DetailBlock>
          </>
        )}
      </div>

      {next && next.slug !== work.slug && <NextLink href={`/works/${next.slug}`} label="Next work" title={next.title} />}
    </article>
  );
}
