"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "./gsap";

const LIGHT = {
  "--bg": "#fdfdfd",
  "--bg-warm": "#f8f7f5",
  "--ink": "#0a0909",
  "--muted": "#707070",
  "--line": "#e8e8e8",
  "--ghost": "#f1f0ee",
};
const DARK = {
  "--bg": "#171717",
  "--bg-warm": "#1d1c1b",
  "--ink": "#f8f8f8",
  "--muted": "#a3a3a3",
  "--line": "#2e2e2e",
  "--ghost": "#1f1f1f",
};

/**
 * Wraps a dark section. As it approaches, the whole page's theme variables
 * ease from paper to charcoal; as it leaves they ease back, so there is no
 * hard edge. Without motion (or without JS) the section is simply a dark
 * block via data-theme="dark", so content is always legible.
 */
export function DarkSection({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current!;
        // With motion on, the section follows the page theme so the whole
        // viewport changes together (no hard edge). Restored on cleanup.
        el.removeAttribute("data-theme");
        const vh = window.innerHeight;
        // Timeline units = scroll pixels from "top at 75%" to "bottom at 25%".
        const total = el.offsetHeight + vh * 0.5;
        const fade = Math.min(vh * 0.3, total / 2);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 25%",
            scrub: 0.4,
          },
        });
        tl.fromTo(root, LIGHT, { ...DARK, ease: "none", duration: fade })
          .to(root, { ...LIGHT, ease: "none", duration: fade }, total - fade);

        return () => {
          tl.kill();
          el.setAttribute("data-theme", "dark");
          Object.keys(LIGHT).forEach((k) => root.style.removeProperty(k));
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-theme="dark" className={className} {...rest}>
      {children}
    </section>
  );
}
