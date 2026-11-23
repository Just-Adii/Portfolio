import Image from "next/image";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { Rule } from "@/components/ui/Rule";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/data/site";
import portrait from "../../../public/images/portrait/aditya-prakash.png";

export function AboutIntro() {
  return (
    <header className="container-page pt-[calc(var(--nav-h)+4rem)] md:pt-[calc(var(--nav-h)+7rem)]">
      <SectionLabel index="A" label="About" className="pb-5" />
      <Rule />
      <div className="grid gap-12 pt-10 md:grid-cols-12 md:gap-x-8 md:pt-14">
        <div className="md:col-span-7">
          <AnimatedHeading
            as="h1"
            immediate
            delay={0.1}
            lines={["More than", "just code."]}
            className="text-[clamp(3.25rem,9vw,9.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em]"
            secondary="outline"
          />
          <ScrollReveal delay={0.35} className="mt-12 grid gap-5 md:mt-20 md:max-w-[40rem] md:grid-cols-2 md:gap-x-8">
            <p className="text-[1.0625rem] leading-[1.7]">
              I&apos;m {siteConfig.name}, currently in my second year of {siteConfig.degree} at {siteConfig.university}.
            </p>
            <p className="leading-[1.7] text-muted">
              My interests extend beyond programming. I enjoy exploring creative tools, experimenting with digital
              experiences, and understanding how technology can help bring ideas to life.
            </p>
            <p className="leading-[1.7] text-muted md:col-start-2">
              I&apos;m still discovering the directions I want to pursue, and that&apos;s part of what makes the process
              interesting.
            </p>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={0.25} className="md:col-span-5 md:col-start-8">
          <figure>
            <ParallaxMedia amount={8} className="aspect-[4/5] bg-bg-warm">
              <Image
                src={portrait}
                alt={`Portrait of ${siteConfig.name}`}
                fill
                // The crop is zoomed 1.35× (plus parallax room), so request a larger file to stay sharp.
                sizes="(min-width: 768px) 60vw, 140vw"
                quality={90}
                className="object-cover object-[50%_20%] scale-[1.35] origin-[50%_30%]"
              />
            </ParallaxMedia>
            <figcaption className="meta mt-4 flex justify-between text-muted">
              <span>{siteConfig.name}</span>
              <span>{siteConfig.year}, CSE</span>
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </header>
  );
}
