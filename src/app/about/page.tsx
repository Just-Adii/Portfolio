import { Afterimage } from "@/components/about/fullstop/Afterimage";
import { BeneathTheSurface } from "@/components/about/fullstop/BeneathTheSurface";
import { Ending } from "@/components/about/fullstop/Ending";
import { NavTone } from "@/components/about/fullstop/NavTone";
import { OneField } from "@/components/about/fullstop/OneField";
import { OpeningSequence } from "@/components/about/fullstop/OpeningSequence";
import { Reflection } from "@/components/about/fullstop/Reflection";
import { WhereIAm } from "@/components/about/fullstop/WhereIAm";
import { pageMetadata } from "@/lib/seo";
import "@/components/about/fullstop/about.css";

export const metadata = pageMetadata(
  "About",
  "About Aditya Prakash: a second-year Computer Science Engineering student at SASTRA Deemed University interested in development, creative tools and new ideas.",
  "/about",
);

/**
 * THE FULL STOP. A sentence ends in one; this page goes through it. One dot
 * is in turn an opening, a hole, a lens, a field, a fixation point and an
 * ending that won't settle. Wording and media: src/data/about.ts.
 */
export default function AboutPage() {
  return (
    <>
      <NavTone />
      <OpeningSequence />
      <BeneathTheSurface />
      <OneField />
      <Afterimage />
      <Reflection />
      <WhereIAm />
      <Ending />
    </>
  );
}
