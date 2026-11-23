"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * One timing language for every Motion animation, and automatic respect
 * for the visitor's "reduce motion" setting (transforms are skipped).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
