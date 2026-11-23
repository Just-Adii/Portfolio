import { AboutIntro } from "@/components/about/AboutIntro";
import { CurrentlyExploring, WhatIDo } from "@/components/about/Interests";
import { Education, Skills } from "@/components/about/Skills";
import { VisualJournal } from "@/components/journal/VisualJournal";
import { ClosingCTA } from "@/components/layout/ClosingCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About",
  "About Aditya Prakash: a second-year Computer Science Engineering student at SASTRA Deemed University interested in development, creative tools and new ideas.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <WhatIDo />
      <Skills />
      <CurrentlyExploring />
      <Education />
      <VisualJournal index="F" detailed showLink={false} />
      <ClosingCTA line="Curious about something I'm working on?" />
    </>
  );
}
