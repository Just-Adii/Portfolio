"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { about, type VersionImage } from "@/data/about";
import { EASE_OUT, cn } from "@/lib/utils";
import { ArtPicture } from "./ArtPicture";
import { LABEL, Serif } from "./type";

const { opening, versions } = about;

/** Must match the media query in about.css. */
const SEQUENCE_MQ =
  "(prefers-reduced-motion: no-preference) and (min-width: 64rem) and (min-height: 36rem), (prefers-reduced-motion: no-preference) and (max-width: 47.99rem) and (orientation: portrait)";

type Box = { x: number; y: number; w: number; h: number };

/** Every position in the sequence, worked out from the stage's real size. */
function measure(stage: HTMLElement) {
  const vw = stage.clientWidth;
  const vh = stage.clientHeight;
  const phone = vw < 768;
  const gutter = parseFloat(getComputedStyle(stage.querySelector<HTMLElement>("[data-fs-caption]")!).paddingLeft);
  const disc = stage.querySelector<HTMLElement>("[data-fs-disc]")!;
  const r = disc.offsetWidth / 2;
  const cx = disc.offsetLeft + r;
  const cy = disc.offsetTop + r;
  const cover = Math.hypot(vw, vh) * 1.02;

  const firstEl = stage.querySelector<HTMLElement>("[data-fs-first-img]")!;
  const base: Box = { x: firstEl.offsetLeft, y: firstEl.offsetTop, w: firstEl.offsetWidth, h: firstEl.offsetHeight };

  const firstImg: VersionImage = phone ? versions.first.mobile : versions.first.desktop;
  const fw = phone ? vw : vw * 1.02;
  const fh = (fw * firstImg.height) / firstImg.width;
  const first: Box = { w: fw, h: fh, x: gutter - fw * (phone ? 0.0513 : 0.0707), y: vh * 0.42 - fh * firstImg.headline[1] };
  const firstStop = { x: first.x + fw * firstImg.stop[0], y: first.y + fh * firstImg.stop[1] };

  const secondImg: VersionImage = phone ? versions.second.mobile : versions.second.desktop;
  const ratio = secondImg.height / secondImg.width;
  const sw = phone ? vw : Math.min(vw, (vh - 150) / ratio);
  const second: Box = { w: sw, h: sw * ratio, x: (vw - sw) / 2, y: 0 };
  const secondStop = { x: second.x + sw * secondImg.stop[0], y: second.y + second.h * secondImg.stop[1] };

  return { vw, cx, cy, r, cover, base, first, firstStop, second, secondStop };
}

/** Scale a box about a point, as values for a transform with a 0 0 origin. */
const zoom = (from: Box, to: Box, at: { x: number; y: number }, by: number) => ({
  x: at.x - (at.x - to.x) * by - from.x,
  y: at.y - (at.y - to.y) * by - from.y,
  scale: (to.w / from.w) * by,
});

const circle = (r: number, at: { x: number; y: number }) => `circle(${r}px at ${at.x}px ${at.y}px)`;

const rise = (delay: number) => ({
  initial: { y: "108%" },
  animate: { y: "0%" },
  transition: { duration: 0.9, ease: EASE_OUT, delay },
});

/**
 * Scenes one and two. The heading's full stop is a disc holding the first
 * version of this page, in negative. Scrolling goes through it; then through
 * the full stop in that version's headline; then through the next one's. A
 * dark stop opens onto a dark scene and a light stop onto a light one.
 */
export function OpeningSequence() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const stage = el.querySelector<HTMLElement>("[data-fs-stage]")!;
      // Sequence styles apply only once the script is running, so the page
      // is complete without it.
      el.dataset.ready = "";
      const mm = gsap.matchMedia();

      mm.add(SEQUENCE_MQ, () => {
        const q = gsap.utils.selector(el);
        const g = () => measure(stage);
        const firstImg = q("[data-fs-first-img]");
        const secondImg = q("[data-fs-second-img]");
        const captions = q("[data-fs-line]");
        gsap.set(captions, { autoAlpha: 0, y: 16 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress * 100;
              el.dataset.tone = (p > 15 && p < 50) || p > 83 ? "dark" : "light";
            },
          },
        });

        // 0–26  Through the disc, into the first version.
        tl.to(q("[data-fs-intro]"), { autoAlpha: 0, duration: 8 }, 0)
          .to(q("[data-fs-heading]"), { yPercent: -34, autoAlpha: 0, duration: 14, ease: "power1.in" }, 2)
          .fromTo(
            q("[data-fs-first]"),
            { clipPath: () => circle(g().r, { x: g().cx, y: g().cy }) },
            { clipPath: () => circle(g().cover, { x: g().cx, y: g().cy }), duration: 24, ease: "power2.in" },
            0,
          )
          .fromTo(
            firstImg,
            { x: 0, y: 0, scale: 1 },
            {
              x: () => g().first.x - g().base.x,
              y: () => g().first.y - g().base.y,
              scale: () => g().first.w / g().base.w,
              duration: 24,
              ease: "power2.inOut",
            },
            0,
          )
          .to(captions[0], { autoAlpha: 1, y: 0, duration: 4 }, 23);

        // 36–58  Through the stop after "JUST CODE".
        tl.to(captions[0], { autoAlpha: 0, duration: 4 }, 37)
          .to(
            firstImg,
            {
              x: () => zoom(g().base, g().first, g().firstStop, 1.45).x,
              y: () => zoom(g().base, g().first, g().firstStop, 1.45).y,
              scale: () => zoom(g().base, g().first, g().firstStop, 1.45).scale,
              duration: 22,
              ease: "power1.in",
            },
            36,
          )
          .fromTo(
            q("[data-fs-second]"),
            { clipPath: () => circle(0, g().firstStop) },
            { clipPath: () => circle(g().cover, g().firstStop), duration: 22, ease: "power3.in" },
            36,
          )
          .fromTo(
            secondImg,
            {
              x: () => g().second.x - g().second.w * 0.06,
              y: 0,
              scale: () => (g().second.w / g().vw) * 1.12,
            },
            { x: () => g().second.x, y: 0, scale: () => g().second.w / g().vw, duration: 22, ease: "power2.out" },
            38,
          )
          .to(captions[1], { autoAlpha: 1, y: 0, duration: 4 }, 57);

        // 70–90  Through the stop after "story", into the dark.
        const full = (): Box => ({ x: 0, y: 0, w: g().vw, h: 0 });
        tl.to(captions[1], { autoAlpha: 0, duration: 4 }, 70)
          .to(
            secondImg,
            {
              x: () => zoom(full(), g().second, g().secondStop, 1.45).x,
              y: () => zoom(full(), g().second, g().secondStop, 1.45).y,
              scale: () => zoom(full(), g().second, g().secondStop, 1.45).scale,
              duration: 20,
              ease: "power1.in",
            },
            70,
          )
          .fromTo(
            q("[data-fs-last]"),
            { clipPath: () => circle(0, g().secondStop) },
            { clipPath: () => circle(g().cover, g().secondStop), duration: 20, ease: "power3.in" },
            70,
          )
          .to(captions[2], { autoAlpha: 1, y: 0, duration: 4 }, 88)
          .to({}, { duration: 8 }, 92);

        return () => {
          el.dataset.tone = "light";
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <>
      <header ref={root} id="top" tabIndex={-1} data-tone="light" className="fs-opening outline-none">
        <div data-fs-stage className="fs-stage">
          <span data-fs-disc aria-hidden className="fs-disc" />

          {/* The first version: at rest, only what fits inside the full stop. */}
          <motion.div
            data-reveal
            className="fs-layer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.55 }}
            style={{ transformOrigin: "var(--disc-x) var(--disc-y)" }}
          >
            <div data-fs-first className="fs-layer fs-first">
              <div data-fs-first-img className="fs-first-img">
                <ArtPicture
                  desktop={versions.first.desktop}
                  mobile={versions.first.mobile}
                  alt={versions.first.alt}
                  desktopSizes="102vw"
                  mobileSizes="100vw"
                  eager
                />
              </div>
              <div data-fs-caption data-fs-line aria-hidden className="fs-caption fs-seq">
                <div>
                  <p className={cn(LABEL, "text-[#fdfdfd]/60")}>{versions.first.label}</p>
                  <p className="mt-2 text-[clamp(1.5rem,2.6vw,2.75rem)] leading-[1.1] tracking-[-0.03em]">{versions.first.line}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <h1 data-fs-heading className="fs-heading">
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span data-reveal className="block" {...rise(0.1)}>
                {opening.heading.first}{" "}
              </motion.span>
            </span>
            <span className="block">
              <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-baseline">
                <motion.span data-reveal className="inline-block" {...rise(0.2)}>
                  {opening.heading.second}
                </motion.span>
              </span>{" "}
              <span className="-mb-[0.3em] -mr-[0.12em] -mt-[0.2em] inline-block overflow-hidden pb-[0.3em] pr-[0.12em] pt-[0.2em] align-baseline">
                <motion.span data-reveal className="inline-block" {...rise(0.36)}>
                  <Serif className="text-[1.2em] leading-[0.75]">{opening.heading.serif}</Serif>
                  <span className="sr-only">.</span>
                </motion.span>
              </span>
            </span>
          </h1>

          <motion.div
            data-reveal
            className="absolute bottom-[clamp(1.75rem,5svh,3rem)] left-(--gutter) right-(--gutter)"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.95 }}
          >
            <p data-fs-intro className="max-w-[26em] text-[clamp(1.0625rem,1.4vw,1.375rem)] leading-[1.5]">
              {opening.description}
            </p>
          </motion.div>

          <div className="fs-seq">
            <div className="sr-only">
              <h2>{versions.heading}</h2>
              <p>{`${versions.first.label}: ${versions.first.line}`}</p>
              <p>{`${versions.second.label}: ${versions.second.line}`}</p>
              <p>{versions.last}</p>
            </div>
          </div>

          <div data-fs-second aria-hidden className="fs-layer fs-second fs-seq">
            <div data-fs-second-img className="fs-second-img">
              <ArtPicture
                desktop={versions.second.desktop}
                mobile={versions.second.mobile}
                alt=""
                desktopSizes="100vw"
                mobileSizes="100vw"
              />
            </div>
            <div data-fs-line className="fs-caption">
              <div>
                <p className={cn(LABEL, "text-muted")}>{versions.second.label}</p>
                <p className="mt-2 text-[clamp(1.5rem,2.6vw,2.75rem)] leading-[1.1] tracking-[-0.03em]">{versions.second.line}</p>
              </div>
            </div>
          </div>

          <div data-fs-last aria-hidden className="fs-layer fs-last fs-seq">
            <p
              data-fs-line
              className="absolute inset-x-(--gutter) top-1/2 -translate-y-1/2 text-[clamp(2rem,5.6vw,6rem)] font-medium leading-none tracking-[-0.045em]"
            >
              {versions.last}
            </p>
          </div>
        </div>
      </header>

      {/* The same story as plain figures: reduced motion, tablets, no script. */}
      <section aria-labelledby="versions-heading" data-tone="dark" className="fs-static bg-charcoal text-paper">
        <h2 id="versions-heading" className="sr-only">
          {versions.heading}
        </h2>
        <div className="container-page grid gap-20 py-24 md:gap-28 md:py-32">
          {[versions.first, versions.second].map((v, i) => (
            <figure key={v.label} className={cn("grid gap-6", i === 1 ? "md:ml-auto md:w-[82%]" : "md:w-[64%]")}>
              <ArtPicture
                desktop={v.desktop}
                mobile={v.mobile}
                alt={v.alt}
                desktopSizes="80vw"
                mobileSizes="92vw"
                className="h-auto w-full"
              />
              <figcaption>
                <span className={cn(LABEL, "block text-paper/60")}>{v.label}</span>
                <span className="mt-1 block text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.1] tracking-[-0.03em]">{v.line}</span>
              </figcaption>
            </figure>
          ))}
          <p className="text-[clamp(2rem,5.6vw,5rem)] font-medium leading-none tracking-[-0.045em]">{versions.last}</p>
        </div>
      </section>
    </>
  );
}
