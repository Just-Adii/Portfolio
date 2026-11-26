"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { about } from "@/data/about";
import { homeDesktop, homeMobile, type HomeStructure } from "@/data/homeStructure";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT, cn } from "@/lib/utils";
import { ArtPicture } from "./ArtPicture";
import { LABEL } from "./type";

const { surface } = about;
type Lens = { x: number; y: number; r: number };

const lensFor = (index: number, variant: "desktop" | "mobile"): Lens => {
  const { at, r } = surface.regions[index][variant];
  return { x: at[0] * 100, y: at[1] * 100, r: r * 100 };
};

/** The homepage hero as boxes and measurements, aligned to its screenshot. */
function Structure({ data, className }: { data: HomeStructure; className?: string }) {
  const scale = data.width / 1440;
  const pattern = `fs-dots-${data.width}`;
  const [dx, dy, dw, dh] = data.dots;
  return (
    <svg viewBox={`0 0 ${data.width} ${data.height}`} fill="none" aria-hidden className={cn("absolute inset-0 size-full", className)}>
      <defs>
        <pattern id={pattern} width="13" height="13" patternUnits="userSpaceOnUse" x={dx} y={dy}>
          <circle cx="6.5" cy="6.5" r="1.2" fill="#f8f8f8" />
        </pattern>
      </defs>
      <rect x={dx} y={dy} width={dw} height={dh} fill={`url(#${pattern})`} opacity="0.55" />
      {data.boxes.map(([x, y, w, h, label], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} stroke="#f8f8f8" strokeOpacity="0.7" strokeWidth={Math.max(0.6, scale)} />
          {label && (
            <text x={x + 3} y={y - 6} fontSize={scale < 1 ? 10 : 15} fill="#d9ab9d" className="font-mono">
              {label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * Scene three. The finished homepage, and a lens onto how it is put
 * together. The lens follows the pointer or a dragging finger; the four
 * buttons send it to a part and say why that part is the way it is.
 */
export function BeneathTheSurface() {
  const plate = useRef<HTMLDivElement>(null);
  const lens = useRef<Lens>(lensFor(0, "desktop"));
  const motionRef = useRef<AnimationPlaybackControls | null>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  const variant = () => (window.matchMedia("(min-width: 48rem)").matches ? "desktop" : "mobile");

  const place = (next: Lens) => {
    lens.current = next;
    const style = plate.current?.style;
    style?.setProperty("--lens-x", next.x.toFixed(2));
    style?.setProperty("--lens-y", next.y.toFixed(2));
    style?.setProperty("--lens-r", next.r.toFixed(2));
  };

  const glideTo = (next: Lens) => {
    motionRef.current?.stop();
    if (reduced) return place(next);
    const from = { ...lens.current };
    motionRef.current = animate(0, 1, {
      duration: 0.75,
      ease: EASE_OUT,
      onUpdate: (t) =>
        place({ x: from.x + (next.x - from.x) * t, y: from.y + (next.y - from.y) * t, r: from.r + (next.r - from.r) * t }),
    });
  };

  // Phones use their own capture, so the resting lens moves with it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const reset = () => place(lensFor(0, mq.matches ? "desktop" : "mobile"));
    reset();
    mq.addEventListener("change", reset);
    return () => {
      mq.removeEventListener("change", reset);
      motionRef.current?.stop();
    };
  }, []);

  const pick = (index: number) => {
    setActive(index);
    glideTo(lensFor(index, variant()));
  };

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" && event.buttons === 0) return;
    const rect = plate.current!.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    motionRef.current?.stop();
    const kind = variant();
    place({ x, y, r: kind === "desktop" ? 15 : 30 });

    // Whichever part the lens is nearest to explains itself.
    const aspect = rect.height / rect.width;
    let nearest = active;
    let best = Infinity;
    surface.regions.forEach((_, i) => {
      const target = lensFor(i, kind);
      const distance = Math.hypot(target.x - x, (target.y - y) * aspect);
      if (distance < best) {
        best = distance;
        nearest = i;
      }
    });
    if (nearest !== active) setActive(nearest);
  };

  const initial = lensFor(0, "desktop");

  return (
    <section aria-labelledby="surface-heading" data-tone="dark" className="bg-charcoal text-paper">
      <div className="grid items-center gap-10 pb-24 pt-16 md:pb-32 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(15rem,20vw)] lg:gap-[4vw] lg:py-24 lg:pr-(--gutter)">
        <div
          ref={plate}
          className="fs-plate aspect-[390/844] max-md:mx-(--gutter) md:aspect-[1440/900]"
          style={{ "--lens-x": initial.x, "--lens-y": initial.y, "--lens-r": initial.r } as React.CSSProperties}
          onPointerMove={follow}
          onPointerDown={follow}
          onPointerLeave={(event) => event.pointerType === "mouse" && glideTo(lensFor(active, variant()))}
        >
          <ArtPicture
            desktop={{ src: surface.desktop.src, width: 2880, height: 1800 }}
            mobile={{ src: surface.mobile.src, width: 1170, height: 2532 }}
            alt={surface.alt}
            desktopSizes="(min-width: 64rem) 76vw, 100vw"
            mobileSizes="92vw"
            className="absolute inset-0 size-full"
          />
          <div aria-hidden className="fs-under">
            <ArtPicture
              desktop={{ src: surface.desktop.negative, width: 2880, height: 1800 }}
              mobile={{ src: surface.mobile.negative, width: 1170, height: 2532 }}
              alt=""
              desktopSizes="(min-width: 64rem) 76vw, 100vw"
              mobileSizes="92vw"
              className="absolute inset-0 size-full"
            />
            <Structure data={homeMobile} className="md:hidden" />
            <Structure data={homeDesktop} className="max-md:hidden" />
          </div>
          <span aria-hidden className="fs-ring" />
        </div>

        <div className="max-lg:px-(--gutter)">
          <h2 id="surface-heading" className="text-[clamp(1.75rem,2.4vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.035em] text-balance">
            {surface.heading}
          </h2>
          <p className={cn(LABEL, "mt-4 text-paper/60")}>
            <span className="pointer-coarse:hidden">{surface.hint}</span>
            <span className="hidden pointer-coarse:inline">{surface.hintTouch}</span>
          </p>
          <ul className="mt-8 lg:mt-12">
            {surface.regions.map((region, i) => {
              const isActive = i === active;
              return (
                <li key={region.id} className="border-t border-paper/15">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => pick(i)}
                    className="flex min-h-14 w-full cursor-pointer items-center gap-4 py-3 text-left text-[1.125rem] tracking-[-0.01em] focus-visible:outline-paper"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "size-2.5 shrink-0 rounded-full transition-[background-color,scale] duration-300",
                        isActive ? "bg-[#c08a7b]" : "scale-60 bg-paper/35",
                      )}
                    />
                    <span className={cn("transition-colors duration-300", isActive ? "text-paper" : "text-paper/60")}>{region.label}</span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-400 ease-(--ease-out)",
                      isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <p className="overflow-hidden pl-6.5 leading-[1.55] text-paper/75">
                      <span className="block pb-5">{region.text}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
