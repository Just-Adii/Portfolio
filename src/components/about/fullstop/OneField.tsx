"use client";

import { useEffect, useRef, useState } from "react";
import { about } from "@/data/about";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { COUNT, dotAt, noise, type Dot, type Frame } from "./field";

const { field } = about;

/**
 * Scene four. One set of dots, three dispositions. Choosing a word doesn't
 * swap the picture: the same dots rearrange, each in its own time, and can
 * be redirected halfway. One of them is the copper one throughout.
 */
export function OneField() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const redraw = useRef<() => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    activeRef.current = active;
    redraw.current();
  }, [active]);

  useEffect(() => {
    const el = canvas.current!;
    const host = section.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let unit = 1;
    let cx = 0;
    let cy = 0;
    let raf = 0;
    let visible = false;
    let last = 0;
    let time = 0;
    let pointer: { x: number; y: number } | null = null;
    let dots: Dot[] = [];

    const frame = (): Frame => ({ time, pointer });

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#f8f8f8";
      for (let i = 1; i < COUNT; i++) {
        const d = dots[i];
        ctx.globalAlpha = Math.min(1, d.a);
        ctx.beginPath();
        ctx.arc(cx + d.x * unit, cy + d.y * unit, Math.max(0.6, d.r * unit), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#c08a7b";
      ctx.beginPath();
      ctx.arc(cx + dots[0].x * unit, cy + dots[0].y * unit, Math.max(5, unit * 0.017), 0, Math.PI * 2);
      ctx.fill();
    };

    const settle = () => {
      const f = frame();
      const shape = field.states[activeRef.current].shape;
      dots = Array.from({ length: COUNT }, (_, i) => ({ ...dotAt(shape, i, f) }));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      time += dt;
      const f = frame();
      const shape = field.states[activeRef.current].shape;
      for (let i = 0; i < COUNT; i++) {
        const d = dots[i];
        const target = dotAt(shape, i, f);
        const k = 1 - Math.exp(-dt * (2.6 + noise(i + 31) * 5));
        d.x += (target.x - d.x) * k;
        d.y += (target.y - d.y) * k;
        d.r += (target.r - d.r) * k;
        d.a += (target.a - d.a) * k;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || reduced || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = width >= 1024;
      cx = wide ? width * 0.64 : width * 0.5;
      cy = wide ? height * 0.53 : height * 0.36;
      unit = wide ? Math.min(width * 0.31, height * 0.4) : Math.min(width * 0.44, height * 0.32);
      settle();
      paint();
    };

    redraw.current = () => {
      if (!reduced) return;
      settle();
      paint();
    };

    const move = (event: globalThis.PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer = { x: (event.clientX - rect.left - cx) / unit, y: (event.clientY - rect.top - cy) / unit };
    };
    const leave = () => {
      pointer = null;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(host);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  }, [reduced]);

  return (
    <section
      ref={section}
      aria-labelledby="field-heading"
      data-tone="dark"
      className="relative flex h-svh min-h-[38rem] items-end overflow-hidden bg-charcoal text-paper lg:max-h-[72rem]"
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <h2 id="field-heading" className="sr-only">
        {field.heading}
      </h2>
      <div className="container-page relative pb-12 lg:pb-[clamp(3rem,9svh,6rem)]">
        <ul className="w-fit">
          {field.states.map((state, i) => {
            const isActive = i === active;
            return (
              <li key={state.word}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(i)}
                  className={cn(
                    "block cursor-pointer py-[0.06em] text-left text-[clamp(2.5rem,12vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] transition-colors duration-350 focus-visible:outline-paper lg:text-[clamp(3rem,5.4vw,6rem)]",
                    isActive ? "text-paper" : "text-paper/40 hover:text-paper/70",
                  )}
                >
                  {state.word}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 grid text-[1.125rem] leading-[1.5] lg:mt-8 lg:text-[1.25rem]">
          {field.states.map((state, i) => (
            <p
              key={state.word}
              aria-hidden={i !== active}
              className={cn(
                "max-w-[24em] transition-opacity duration-350 [grid-area:1/1]",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              {state.line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
