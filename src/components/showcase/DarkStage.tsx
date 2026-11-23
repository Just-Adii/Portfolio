"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { cn } from "@/lib/utils";

/**
 * A self-contained charcoal scene (it sets data-theme="dark" on itself and
 * never touches the global theme, so it can't fight ScrollTheme). As it
 * scrolls in, its panel opens from an inset, rounded frame to full bleed,
 * like an aperture widening onto a screen.
 */
export function DarkStage({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { clipPath: "inset(0% 5% 0% 5% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 25%", scrub: 0.5 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-theme="dark" className={cn("bg-bg text-ink", className)} {...rest}>
      {children}
    </section>
  );
}
