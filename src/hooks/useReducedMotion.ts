"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

/** True when the visitor asked the OS for reduced motion. */
export function useReducedMotion(): boolean {
  return Boolean(useMotionReducedMotion());
}
