"use client";

import Image from "next/image";
import { motion, type Transition } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { siteConfig } from "@/data/site";
import { EASE_OUT, getSocialLinks } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ParallaxLayer } from "@/components/ui/ParallaxLayer";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import portrait from "../../../public/images/portrait/aditya-prakash.png";

const [first, last] = siteConfig.name.toUpperCase().split(" ");

/** Dot matrix: fine ink dots on a 13px grid, faded to nothing at the edges. */
const DOT_MASK = "radial-gradient(ellipse 46% 52% at 50% 58%, #000 30%, transparent 100%)";
const dotMatrix: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at center, color-mix(in srgb, var(--ink) 28%, transparent) 1.1px, transparent 1.6px)",
  backgroundSize: "13px 13px",
  backgroundPosition: "center",
  WebkitMaskImage: DOT_MASK,
  maskImage: DOT_MASK,
};

/**
 * Entrance choreography (seconds). Beats overlap: each one starts when the
 * previous is a little past halfway, so the sequence flows instead of
 * queueing. name → left copy → right copy → dots → portrait.
 */
const BEAT = {
  first: 0.1, // ADITYA, letter by letter
  last: 0.4, // PRAKASH, letter by letter
  left: 0.85,
  right: 1.2,
  dots: 1.45,
  portrait: 1.65,
};
const LETTER_STAGGER = 0.035;

/** One word whose letters rise out of a mask in a quick ripple. */
function Word({ text, start, outline }: { text: string; start: number; outline?: boolean }) {
  return (
    <span className="-mr-[0.14em] block overflow-hidden pb-[0.04em] pr-[0.14em]">
      <span className={outline ? "text-outline block" : "block"}>
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            data-reveal
            className="inline-block"
            initial={{ y: "105%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, ease: EASE_OUT, delay: start + i * LETTER_STAGGER }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const ease = (duration: number, delay: number): Transition => ({ duration, ease: EASE_OUT, delay });

  const fadeUp = (delay: number, y = 20) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: ease(1, delay),
  });

  const pills = getSocialLinks().filter((s) => s.key === "instagram" || s.key === "linkedin");

  return (
    <section
      ref={hero}
      id="top"
      tabIndex={-1}
      aria-label="Introduction"
      className="relative isolate overflow-clip outline-none lg:flex lg:h-svh lg:max-h-[68rem] lg:min-h-[44rem] lg:flex-col"
    >
      {/* ── Layer 1: the name, on its own row. Drifts up slightly on scroll. ── */}
      <ParallaxLayer
        trigger={hero}
        distance={-90}
        start="top top"
        end="bottom top"
        className="pointer-events-none relative z-20 shrink-0 pt-[calc(var(--nav-h)+2.5rem)] lg:pt-[calc(var(--nav-h)+clamp(1.25rem,4svh,3.5rem))]"
      >
        <h1 className="container-page select-none" aria-label={siteConfig.name}>
          {/* Sized in container units so the name always spans the content width exactly. */}
          <span className="@container block">
            <span
              aria-hidden
              className="flex flex-col whitespace-nowrap text-[clamp(3.5rem,18.5cqw,9rem)] font-bold uppercase leading-[0.84] tracking-[-0.05em] lg:flex-row lg:justify-between lg:gap-[0.2em] lg:text-[12.3cqw]"
            >
              <Word text={first} start={BEAT.first} outline />
              <span className="self-end lg:self-auto">
                <Word text={last} start={BEAT.last} />
              </span>
            </span>
          </span>
        </h1>
      </ParallaxLayer>

      {/*
        ── Layer 2: dot matrix + portrait. On desktop this row fills the
        space under the name (with a small breathing gap), and its width
        stops short of the side copy, so nothing overlaps. ──
      */}
      <ParallaxLayer
        trigger={hero}
        distance={60}
        start="top top"
        end="bottom top"
        minWidth={1024}
        className="pointer-events-none relative z-10 mt-6 flex justify-center lg:mt-[clamp(0.75rem,2svh,1.5rem)] lg:min-h-0 lg:flex-1 lg:items-end"
      >
        <div className="relative aspect-[1448/1086] w-[min(100%,36rem)] lg:aspect-auto lg:h-full lg:w-[calc(100%-2*(var(--gutter)+15rem))]">
          {/* Dot matrix: a halo of fine dots that opens outward from the centre. */}
          <motion.div
            data-reveal
            aria-hidden
            className="absolute -inset-x-[18%] -top-[6%] bottom-0"
            style={dotMatrix}
            initial={{ opacity: 0, clipPath: "circle(0% at 50% 60%)" }}
            animate={{ opacity: 1, clipPath: "circle(75% at 50% 60%)" }}
            transition={ease(1.65, BEAT.dots)}
          />
          {/* Portrait: rises while coming into focus. */}
          <motion.div
            data-reveal
            className="absolute inset-0 origin-bottom"
            initial={{ opacity: 0, y: 70, scale: 1.06, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{
              ...ease(1.35, BEAT.portrait),
              opacity: { duration: 0.8, ease: EASE_OUT, delay: BEAT.portrait },
            }}
          >
            <Image
              src={portrait}
              alt={`Black-and-white portrait of ${siteConfig.name} in glasses and a dark sweater`}
              fill
              preload
              quality={90}
              sizes="(min-width: 1024px) 60vw, 36rem"
              className="object-contain object-bottom"
            />
          </motion.div>
        </div>
      </ParallaxLayer>

      {/* ── Layer 3: side copy, pinned to the bottom corners on desktop. ── */}
      <div className="container-page relative z-20 grid gap-10 pb-14 pt-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-[minmax(0,15rem)_1fr_minmax(0,14rem)] lg:items-end lg:pb-[clamp(2rem,6svh,4rem)] lg:pt-0 xl:grid-cols-[minmax(0,17rem)_1fr_minmax(0,15rem)]">
        <div className="lg:pointer-events-auto">
          <h2 className="text-[1.45rem] font-semibold leading-[1.05] tracking-[-0.03em] xl:text-[1.6rem]">
            {siteConfig.roleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  data-reveal
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={ease(0.9, BEAT.left + i * 0.09)}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
          <motion.p
            data-reveal
            className="mt-4 max-w-[34ch] text-[0.95rem] leading-relaxed text-muted"
            {...fadeUp(BEAT.left + 0.26)}
          >
            {siteConfig.heroSummary}
          </motion.p>
          <motion.div data-reveal {...fadeUp(BEAT.left + 0.4, 14)}>
            <MagneticButton
              href="/collaborate"
              className="meta mt-7 items-center gap-2 rounded-full bg-ink py-3.5 pl-5 pr-4 text-bg transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--ink)_82%,var(--bg))]"
            >
              Let&apos;s collaborate
              <ArrowUpRight aria-hidden className="arrow arrow-ne size-4" strokeWidth={1.75} />
            </MagneticButton>
          </motion.div>
        </div>

        <span aria-hidden className="hidden lg:block" />

        <div className="flex flex-col gap-6 lg:pointer-events-auto lg:items-end lg:text-right">
          <motion.p data-reveal className="meta text-muted" {...fadeUp(BEAT.right)}>
            CSE · SASTRA · {siteConfig.year}
          </motion.p>
          {/* Social pills, as in the reference. Unset links show as "soon" and are not clickable. */}
          <ul className="flex flex-wrap gap-2.5 lg:flex-col lg:items-end">
            {pills.map((s, i) => {
              const Icon = s.key === "instagram" ? InstagramIcon : LinkedInIcon;
              const pill =
                "inline-flex items-center gap-2 rounded-full border border-line bg-bg py-2 pl-3.5 pr-4 text-sm font-medium transition-[border-color,background-color,color] duration-300";
              return (
                <motion.li key={s.key} data-reveal {...fadeUp(BEAT.right + 0.1 + i * 0.08, 12)}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`group ${pill} hover:border-ink hover:bg-ink hover:text-bg`}
                    >
                      <Icon className="size-4" />
                      {s.label}
                      <ArrowUpRight aria-hidden className="arrow arrow-ne -ml-0.5 size-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className={`${pill} text-muted`} title={`${s.label} link coming soon`}>
                      <Icon className="size-4" />
                      {s.label}
                      <span className="sr-only">(link coming soon)</span>
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ul>
          <motion.a
            data-reveal
            href="#introduction"
            className="group meta hidden items-center gap-3 text-muted transition-colors hover:text-ink lg:inline-flex"
            {...fadeUp(BEAT.right + 0.26, 12)}
          >
            Scroll to explore
            <span aria-hidden className="relative block h-7 w-px overflow-hidden bg-line">
              <span className="scroll-cue-line absolute inset-0 bg-ink" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
