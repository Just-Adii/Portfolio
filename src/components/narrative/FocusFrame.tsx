"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useLayoutEffect, useRef, type RefObject } from "react";
import { EASE_OUT, cn } from "@/lib/utils";

type BracketsProps = {
  className?: string;
  /** Bracket arm length in px. */
  arm?: number;
  /** Extra space outside the parent, in px. */
  inset?: number;
};

/**
 * The FRAME motif: four thin corner brackets that fill their positioned
 * parent. Purely decorative and never intercepts pointer events.
 */
export function Brackets({ className, arm = 14, inset = 0 }: BracketsProps) {
  const corner = "absolute border-current";
  const size = { width: arm, height: arm };
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ inset: -inset }}
      data-brackets
    >
      <span className={cn(corner, "left-0 top-0 border-l border-t")} style={size} />
      <span className={cn(corner, "right-0 top-0 border-r border-t")} style={size} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} style={size} />
      <span className={cn(corner, "bottom-0 right-0 border-b border-r")} style={size} />
    </span>
  );
}

/**
 * A focus frame that glides to whichever element `target` points at,
 * measured relative to `container`. Re-measures on resize. Use one per
 * scene so the frame reads as a single object moving between ideas.
 * Positions live in motion values, so moving never re-renders React.
 */
export function TrackingFocusFrame({
  container,
  target,
  padding = 12,
  className,
  arm,
  focusKey,
}: {
  container: RefObject<HTMLElement | null>;
  target: RefObject<HTMLElement | null>;
  /** Change this when the target changes, to re-measure. */
  focusKey: string | number;
  /** Space between the frame and the target, in px. */
  padding?: number;
  className?: string;
  arm?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const opacity = useMotionValue(0);
  const placed = useRef(false);

  useLayoutEffect(() => {
    const measure = () => {
      const c = container.current;
      const t = target.current;
      if (!c || !t) return;
      const cr = c.getBoundingClientRect();
      const tr = t.getBoundingClientRect();
      const next = [
        [x, tr.left - cr.left - padding],
        [y, tr.top - cr.top - padding],
        [width, tr.width + padding * 2],
        [height, tr.height + padding * 2],
      ] as const;
      for (const [mv, v] of next) {
        if (placed.current) animate(mv, v, { duration: 0.5, ease: EASE_OUT });
        else mv.set(v);
      }
      opacity.set(1);
      placed.current = true;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (container.current) ro.observe(container.current);
    if (target.current) ro.observe(target.current);
    return () => ro.disconnect();
  }, [focusKey, container, target, padding, x, y, width, height, opacity]);

  return (
    <motion.span
      aria-hidden
      className={cn("pointer-events-none absolute left-0 top-0", className)}
      style={{ x, y, width, height, opacity }}
    >
      <Brackets arm={arm} />
    </motion.span>
  );
}
