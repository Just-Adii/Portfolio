"use client";

import { motion } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT } from "@/lib/utils";

/** BUILD: a small interface assembling itself. */
export function BuildVisual() {
  const block = (delay: number) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE_OUT, delay },
  });
  return (
    <div className="absolute inset-0 flex overflow-hidden rounded-[6px] border border-line bg-bg" aria-hidden>
      <motion.div {...block(0.05)} className="flex w-[22%] flex-col gap-2 border-r border-line p-3">
        <span className="h-2 w-2/3 rounded-full bg-ink" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 rounded-full bg-line" style={{ width: `${80 - i * 12}%` }} />
        ))}
      </motion.div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <motion.span {...block(0.15)} className="h-3 w-1/3 rounded-full bg-ink" />
        <motion.span {...block(0.2)} className="h-1.5 w-1/2 rounded-full bg-line" />
        <div className="mt-1 grid flex-1 grid-cols-3 gap-2.5">
          {[0, 1, 2].map((i) => (
            <motion.div key={i} {...block(0.28 + i * 0.07)} className="flex flex-col justify-end gap-1.5 rounded-[4px] border border-line bg-bg-warm p-2">
              <span className="h-1.5 w-3/4 rounded-full bg-ink/70" />
              <span className="h-1.5 w-1/2 rounded-full bg-line" />
            </motion.div>
          ))}
        </div>
        <motion.span {...block(0.5)} className="h-6 w-20 rounded-full bg-ink" />
      </div>
    </div>
  );
}

/** CREATE: an easing curve with keyframes, a dot travelling along it. */
export function CreateVisual() {
  const reduced = useReducedMotion();
  const path = "M 20 150 C 120 150, 150 30, 300 30";
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[6px] bg-charcoal text-paper" aria-hidden>
      <svg viewBox="0 0 320 180" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        {[30, 60, 90, 120, 150].map((y) => (
          <line key={y} x1="20" x2="300" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <motion.path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        />
        <line x1="20" y1="150" x2="120" y2="150" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 3" />
        <line x1="300" y1="30" x2="150" y2="30" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 3" />
        <circle cx="120" cy="150" r="3" fill="currentColor" fillOpacity="0.5" />
        <circle cx="150" cy="30" r="3" fill="currentColor" fillOpacity="0.5" />
        {[
          [20, 150],
          [300, 30],
        ].map(([x, y]) => (
          <rect key={x} x={x - 5} y={y - 5} width="10" height="10" transform={`rotate(45 ${x} ${y})`} fill="#9c6455" />
        ))}
        <motion.circle
          r="5"
          fill="currentColor"
          initial={{ cx: 20, cy: 150 }}
          animate={
            reduced
              ? { cx: 160, cy: 88 }
              : { cx: [20, 70, 120, 170, 230, 300], cy: [150, 141, 112, 72, 41, 30] }
          }
          transition={reduced ? { duration: 0 } : { duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
        />
      </svg>
      <span className="meta absolute bottom-3 left-3 text-[0.55rem] text-paper/60">ease-out · 0.6s</span>
    </div>
  );
}

/** EXPERIMENT: a dot field that swells around the pointer. */
export function ExperimentVisual() {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = el.current?.getBoundingClientRect();
    if (!r || !el.current) return;
    el.current.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.current.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const lens = "radial-gradient(circle at var(--mx) var(--my), #000 0%, transparent 32%)";
  return (
    <div
      ref={el}
      onPointerMove={move}
      className="absolute inset-0 overflow-hidden rounded-[6px] border border-line bg-bg-warm [--mx:50%] [--my:50%]"
      aria-hidden
    >
      <span
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, color-mix(in srgb, var(--ink) 30%, transparent) 1px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />
      <span
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, var(--ink) 3px, transparent 3.5px)",
          backgroundSize: "14px 14px",
          WebkitMaskImage: lens,
          maskImage: lens,
        }}
      />
      <span className="meta absolute bottom-3 left-3 text-[0.55rem] text-muted">Move here</span>
    </div>
  );
}
