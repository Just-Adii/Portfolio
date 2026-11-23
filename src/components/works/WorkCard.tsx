"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { Work } from "@/data/works";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, pad } from "@/lib/utils";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { Brackets } from "@/components/narrative/FocusFrame";

const ASPECT: Record<Work["shape"], string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
  wide: "aspect-[4/3] md:aspect-[21/9]",
};

type Props = { work: Work; index: number; className?: string; sizes?: string };

export function WorkCard({
  work,
  index,
  className,
  sizes = "(min-width: 768px) 60vw, 100vw",
}: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const placeholder = work.status === "placeholder";
  const number = pad(index + 1);

  // Muted preview only for a mouse hover, never on touch or reduced motion.
  const play = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !video.current) return;
    video.current.play().catch(() => {});
  };
  const stop = () => {
    if (!video.current) return;
    video.current.pause();
    video.current.currentTime = 0;
  };

  return (
    <article className={cn("group/card", className)}>
      <Link
        href={`/works/${work.slug}`}
        onPointerEnter={play}
        onPointerLeave={stop}
        className="group block"
        aria-label={`${work.title}, ${work.category}${placeholder ? " (coming soon)" : ""}`}
      >
        <div className="relative">
          {/* The focus frame settles around the piece you're looking at. */}
          <span className="pointer-events-none absolute -inset-2.5 z-10 scale-[1.02] text-ink opacity-0 transition-[opacity,transform] duration-500 ease-(--ease-out) group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
            <Brackets arm={14} />
          </span>
          <ParallaxMedia
            className={cn(ASPECT[work.shape], "bg-bg-warm")}
            amount={10}
          >
            <div className="relative size-full transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.04]">
              {work.thumbnail ? (
                <Image
                  src={work.thumbnail}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover"
                />
              ) : (
                <PlaceholderFrame
                  index={number}
                  label={work.disciplines.join(" · ")}
                />
              )}
              {work.previewVideo && (
                <video
                  ref={video}
                  src={work.previewVideo}
                  poster={work.thumbnail}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden
                  className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
              {/* Very light veil that lifts on hover. */}
              <span
                aria-hidden
                className="absolute inset-0 bg-black/[0.04] transition-opacity duration-500 group-hover:opacity-0"
              />
            </div>
          </ParallaxMedia>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className="text-[clamp(1.25rem,1.6vw,1.6rem)] font-semibold uppercase leading-tight tracking-[-0.02em]">
              <span className="tabular-nums text-muted transition-colors duration-350 group-hover:text-ink">
                {number} /
              </span>{" "}
              {work.title}
            </h3>
            <p className="meta mt-2 text-muted transition-colors duration-350 group-hover:text-ink">
              {work.disciplines.join(" — ")}
              {work.year && (
                <span className="tabular-nums"> · {work.year}</span>
              )}
            </p>
          </div>
          <span className="meta flex shrink-0 items-center gap-1.5 pt-1.5">
            {placeholder ? (
              <span className="rounded-full border border-line px-2.5 py-1 text-muted">
                Coming soon
              </span>
            ) : (
              <>
                <span className="link-underline hidden sm:inline">
                  View work
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="arrow arrow-ne size-4"
                  strokeWidth={1.5}
                />
              </>
            )}
          </span>
        </div>
      </Link>
    </article>
  );
}
