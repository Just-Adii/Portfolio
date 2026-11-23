"use client";

import { motion } from "motion/react";
import { EASE_OUT, cn } from "@/lib/utils";

type Props = {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Style for every line after the first: muted grey or outlined. */
  secondary?: "muted" | "outline";
  delay?: number;
  /** Animate on mount instead of on scroll-into-view. */
  immediate?: boolean;
  id?: string;
};

/**
 * Heading whose lines rise out of a mask, one after another.
 * Each line is a block so the composition stays fixed (no reflow).
 */
export function AnimatedHeading({
  lines,
  as = "h2",
  className,
  secondary,
  delay = 0,
  immediate = false,
  id,
}: Props) {
  const Tag = as;
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag id={id} className={className}>
      <motion.span
        className="block"
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: 0.09, delayChildren: delay }}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              data-reveal
              className={cn("block", i > 0 && secondary && (secondary === "muted" ? "text-muted" : "text-outline"))}
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
