import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnimatedHeading } from "./AnimatedHeading";
import { Rule } from "./Rule";
import { ScrollReveal } from "./ScrollReveal";
import { SectionLabel } from "./SectionLabel";

type Props = {
  index: string;
  label: string;
  title: readonly string[];
  description?: string;
  /** Right-aligned slot under the description (e.g. a "view all" link). */
  aside?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  /** id for aria-labelledby on the parent section. */
  id?: string;
};

/**
 * Shared section opening: index rail, a two-line display heading where
 * the second line is set in muted ink, and an optional description.
 */
export function SectionHeader({ index, label, title, description, aside, as = "h2", className, id }: Props) {
  return (
    <header className={cn("relative", className)}>
      <div className="flex items-center justify-between gap-6 pb-5">
        <SectionLabel index={index} label={label} />
      </div>
      <Rule />
      <div className="grid gap-8 pt-10 md:grid-cols-12 md:gap-x-8 md:pt-14">
        <AnimatedHeading
          id={id}
          as={as}
          lines={title}
          className="display-lg md:col-span-8"
          secondary="muted"
        />
        {(description || aside) && (
          <ScrollReveal delay={0.15} className="flex flex-col justify-end gap-6 md:col-span-4 md:pb-2">
            {description && <p className="max-w-[38ch] text-base leading-relaxed text-muted">{description}</p>}
            {aside}
          </ScrollReveal>
        )}
      </div>
    </header>
  );
}
