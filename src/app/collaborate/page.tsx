import { CollaborationExperience } from "@/components/collaboration/CollaborationExperience";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Collaborate",
  "Collaborate with Aditya Prakash on development projects, creative work like video and motion, or experiments and hackathons.",
  "/collaborate",
);

export default function CollaboratePage() {
  return (
    <div className="pb-8 pt-[calc(var(--nav-h)-5rem)] md:pt-[calc(var(--nav-h)-9rem)]">
      <CollaborationExperience index="05" as="h1" />
    </div>
  );
}
