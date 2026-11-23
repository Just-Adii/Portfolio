"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { FocusRegion } from "@/data/projects";
import { EASE_OUT, cn } from "@/lib/utils";
import { Brackets } from "@/components/narrative/FocusFrame";

const ZOOM = 1.14;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * A real interface image with a movable point of focus. When `focus` is
 * set, the image zooms gently toward that region, the focus frame wraps
 * it, and everything outside dims a little. Without focus it shows the
 * whole interface, framed. Percent coordinates, from the image's top-left.
 */
export function InterfaceSpotlight({
  src,
  alt,
  focus,
  annotation,
  className,
  sizes = "(min-width: 1024px) 58vw, 100vw",
}: {
  src: string;
  alt: string;
  focus?: FocusRegion;
  annotation?: string;
  className?: string;
  sizes?: string;
}) {
  const s = focus ? ZOOM : 1;
  // Pull the region toward the centre without ever exposing an edge.
  const maxShift = (s - 1) * 50;
  const tx = focus ? clamp((50 - (focus.x + focus.w / 2)) * s, -maxShift, maxShift) : 0;
  const ty = focus ? clamp((50 - (focus.y + focus.h / 2)) * s, -maxShift, maxShift) : 0;

  // Where the region lands after the transform, in container percent.
  const frame = focus
    ? {
        left: clamp((focus.x - 50) * s + 50 + tx, 1, 99),
        top: clamp((focus.y - 50) * s + 50 + ty, 1, 99),
        width: Math.min(focus.w * s, 98),
        height: Math.min(focus.h * s, 98),
      }
    : { left: 2, top: 3, width: 96, height: 94 };

  const t = { duration: 0.6, ease: EASE_OUT };

  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden rounded-[6px] border border-line bg-bg-warm", className)}>
      <motion.div className="absolute inset-0" initial={false} animate={{ scale: s, x: `${tx}%`, y: `${ty}%` }} transition={t}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </motion.div>

      {/* Focus frame; its huge shadow gently dims everything outside. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute text-ink"
        initial={false}
        animate={{
          left: `${frame.left}%`,
          top: `${frame.top}%`,
          width: `${frame.width}%`,
          height: `${frame.height}%`,
          boxShadow: focus ? "0 0 0 200vmax rgba(10,9,9,0.16)" : "0 0 0 200vmax rgba(10,9,9,0)",
        }}
        transition={t}
      >
        <Brackets arm={16} />
        {annotation && focus && (
          <motion.span
            key={annotation}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...t, delay: 0.25 }}
            className="absolute left-0 top-full mt-3 flex items-center gap-2"
          >
            <span className="h-px w-6 bg-ink" />
            <span className="meta rounded-full bg-ink px-2.5 py-1 text-[0.6rem] text-bg">{annotation}</span>
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
