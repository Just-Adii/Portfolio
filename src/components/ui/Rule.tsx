"use client";

import { motion } from "motion/react";
import { EASE_OUT, cn } from "@/lib/utils";

/** Hairline that draws from left to right as it enters view. */
export function Rule({ className }: { className?: string }) {
  return (
    <motion.hr
      data-reveal
      aria-hidden
      className={cn("h-px origin-left border-0 bg-line", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.2, ease: EASE_OUT }}
    />
  );
}
