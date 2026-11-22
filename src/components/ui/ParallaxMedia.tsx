"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Percent of the frame the inner layer travels (keep it small). */
  amount?: number;
};

/**
 * Frame with `overflow: hidden` whose oversized inner layer drifts
 * against the scroll. The frame itself scrolls normally. Put an
 * <Image fill /> (or any media) inside.
 */
export function ParallaxMedia({ children, className, amount = 8 }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          inner.current,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame, dependencies: [amount] },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      {/* Oversized by `amount`% so no edge ever shows while it moves. */}
      <div
        ref={inner}
        className="absolute inset-x-0"
        style={{ top: `-${amount}%`, bottom: `-${amount}%`, willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  );
}
