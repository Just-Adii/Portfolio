"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode, type PointerEvent } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Max pull toward the cursor, in px. */
  strength?: number;
  ariaLabel?: string;
};

const MotionLink = motion.create(Link);

/**
 * A link that leans a few pixels toward a fine pointer.
 * No effect on touch devices or with reduced motion.
 */
export function MagneticButton({ href, children, className, strength = 7, ariaLabel }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 22, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 22, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * strength);
    y.set(Math.max(-1, Math.min(1, dy)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const external = /^(https?:|mailto:)/.test(href);

  return (
    <MotionLink
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      {...(external && !href.startsWith("mailto:") ? { target: "_blank", rel: "noreferrer" } : {})}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={cn("group inline-flex", className)}
    >
      {children}
    </MotionLink>
  );
}
