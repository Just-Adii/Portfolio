import { CollaborationExperience } from "@/components/collaboration/CollaborationExperience";
import { ContactCTA } from "@/components/home/ContactCTA";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { SelectedWorks } from "@/components/home/SelectedWorks";
import { VisualJournal } from "@/components/journal/VisualJournal";
import { NarrativeIntro } from "@/components/narrative/NarrativeIntro";

/**
 * The homepage as one story:
 * I the person (hero) · II curiosity · III creation · IV the thinking ·
 * V the human side · VI the invitation · VII the ending.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <NarrativeIntro />
      <SelectedWorks />
      <FeaturedProjects />
      <VisualJournal />
      <CollaborationExperience />
      <ContactCTA />
    </>
  );
}
