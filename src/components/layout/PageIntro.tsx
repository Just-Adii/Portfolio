import type { ReactNode } from "react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rule } from "@/components/ui/Rule";

type Props = {
  index: string;
  label: string;
  title: readonly string[];
  description?: string;
  children?: ReactNode;
};

/** Opening block for inner pages: label, oversized h1, short description. */
export function PageIntro({ index, label, title, description, children }: Props) {
  return (
    <header className="container-page pt-[calc(var(--nav-h)+4rem)] md:pt-[calc(var(--nav-h)+7rem)]">
      <SectionLabel index={index} label={label} className="pb-5" />
      <Rule />
      <div className="grid gap-10 pt-10 md:grid-cols-12 md:gap-x-8 md:pt-14">
        <AnimatedHeading
          as="h1"
          immediate
          delay={0.1}
          lines={title}
          className="text-[clamp(3rem,9vw,9.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em] md:col-span-12"
          secondary="outline"
        />
        {(description || children) && (
          <ScrollReveal delay={0.35} className="flex flex-col justify-end gap-6 md:col-span-4 md:col-start-9">
            {description && <p className="max-w-[36ch] leading-relaxed text-muted">{description}</p>}
            {children}
          </ScrollReveal>
        )}
      </div>
    </header>
  );
}
