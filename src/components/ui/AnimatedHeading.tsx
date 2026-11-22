"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT, cn } from "@/lib/utils";

type Props = {
  lines: readonly string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Class applied to every line (e.g. muted second line). */
  lineClassName?: (index: number) => string | undefined;
  delay?: number;
  /** Animate on mount instead of on scroll-into-view. */
  immediate?: boolean;
};

/**
 * Heading whose lines rise out of a mask, one after another.
 * Each line is a block so the composition stays fixed (no reflow).
 */
export function AnimatedHeading({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  immediate = false,
}: Props) {
  const reduced = useReducedMotion();
  const Tag = as;
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className}>
      <motion.span
        className="block"
        initial={reduced ? false : "hidden"}
        {...trigger}
        transition={{ staggerChildren: 0.09, delayChildren: delay }}
      >
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              data-reveal
              className={cn("block", lineClassName?.(i))}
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
