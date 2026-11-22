"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. Kept small on purpose. */
  y?: number;
  as?: "div" | "li" | "section" | "p" | "figure";
};

/** Fades + lifts its content once as it enters the viewport. */
export function ScrollReveal({ children, className, delay = 0, y = 24, as = "div" }: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.65, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}
