"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  /**
   * Total travel in px across the trigger's scroll range.
   * Negative moves up (feels faster than the page), positive lags behind.
   */
  distance: number;
  /** Horizontal travel instead of / in addition to vertical. */
  x?: number;
  /** Element whose scroll range drives the effect. Defaults to this layer. */
  trigger?: React.RefObject<HTMLElement | null>;
  /** ScrollTrigger start/end. Defaults cover the element crossing the viewport. */
  start?: string;
  end?: string;
  /** Disable below this width (px) – parallax is simplified on phones. */
  minWidth?: number;
};

/** Moves its children a small, scroll-linked distance. Off for reduced motion. */
export function ParallaxLayer({
  children,
  className,
  distance,
  x = 0,
  trigger,
  start = "top bottom",
  end = "bottom top",
  minWidth = 0,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: ${minWidth}px)`, () => {
        gsap.fromTo(
          ref.current,
          { y: 0, x: 0 },
          {
            y: distance,
            x,
            ease: "none",
            scrollTrigger: {
              trigger: trigger?.current ?? ref.current,
              start,
              end,
              scrub: 0.6,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [distance, x, minWidth, start, end] },
  );

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
