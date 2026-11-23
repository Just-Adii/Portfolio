import { PageIntro } from "@/components/layout/PageIntro";
import { ClosingCTA } from "@/components/layout/ClosingCTA";
import { WorksGallery } from "@/components/works/WorksGallery";
import { publishedWorks, works } from "@/data/works";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Works",
  "Creative works by Aditya Prakash: video editing, motion graphics, Blender renders and visual storytelling.",
  "/works",
);

export default function WorksPage() {
  const empty = publishedWorks.length === 0;
  return (
    <>
      <PageIntro
        index="02"
        label="Works"
        title={["Selected", "works"]}
        description="A collection of creative experiments, visual explorations, and ideas brought to life."
      >
        {empty && (
          <p className="meta border-t border-line pt-4 text-muted">
            First pieces are being prepared. The frames below are reserved for them.
          </p>
        )}
      </PageIntro>
      <section aria-label="All works" className="container-page pt-20 md:pt-28">
        <WorksGallery works={works} />
      </section>
      <ClosingCTA line="Want to make something like this together?" />
    </>
  );
}
