"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { Work } from "@/data/works";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { Brackets } from "@/components/narrative/FocusFrame";
import { pad } from "@/lib/utils";

/**
 * Published works, one at a time. Each frame opens through an aperture
 * reveal (an expanding clip-path) as it scrolls in, then its metadata
 * settles. Not pinned: the visitor scrolls freely.
 */
function FeaturedWorkScene({ work, index, total }: { work: Work; index: number; total: number }) {
  const scene = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(scene);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: scene.current, start: "top 85%", end: "top 15%", scrub: 0.5 },
        });
        tl.fromTo(q("[data-aperture]"), { clipPath: "inset(22% 30% 22% 30%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out" })
          .fromTo(q("[data-aperture-img]"), { scale: 1.18 }, { scale: 1, ease: "power2.out" }, 0)
          .fromTo(q("[data-aperture-frame]"), { scale: 0.55, opacity: 0 }, { scale: 1, opacity: 1, ease: "power2.out" }, 0)
          .fromTo(q("[data-aperture-meta]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0 }, 0.6);
      });
      return () => mm.revert();
    },
    { scope: scene },
  );

  return (
    <article ref={scene} className="py-10 md:py-16">
      <Link href={`/works/${work.slug}`} className="group block">
        <div className="relative">
          <span data-aperture-frame className="absolute -inset-3 text-ink md:-inset-5">
            <Brackets arm={18} />
          </span>
          <div data-aperture className="relative aspect-[16/9] overflow-hidden bg-bg-warm">
            <div data-aperture-img className="absolute inset-0 transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.03]">
              {work.thumbnail && (
                <Image src={work.thumbnail} alt={`${work.title}, ${work.category}`} fill sizes="100vw" className="object-cover" />
              )}
            </div>
          </div>
        </div>
        <div data-aperture-meta className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="meta tabular-nums text-muted">
              Work {pad(index + 1)} / {pad(total)}
            </p>
            <h3 className="mt-3 text-[clamp(2rem,4vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{work.title}</h3>
            <p className="meta mt-3 text-muted">
              {work.disciplines.join(" — ")}
              {work.year && ` · ${work.year}`}
            </p>
          </div>
          <span className="meta flex items-center gap-1.5">
            <span className="link-underline">View work</span>
            <ArrowUpRight aria-hidden className="arrow arrow-ne size-4" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function CinematicGallery({ works }: { works: Work[] }) {
  return (
    <div className="flex flex-col gap-10 md:gap-20">
      {works.map((w, i) => (
        <FeaturedWorkScene key={w.slug} work={w} index={i} total={works.length} />
      ))}
    </div>
  );
}
