"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Brackets } from "./FocusFrame";
import { CreativeVisual } from "./CreativeVisual";
import { DevelopmentVisual } from "./DevelopmentVisual";
import { ExplorationVisual } from "./ExplorationVisual";

const STATEMENT = "There's always something new worth exploring.";
const DISCIPLINES = [
  { word: "Develop.", copy: "Understanding how things work. Building things that work.", Visual: DevelopmentVisual },
  {
    word: "Create.",
    copy: "Sometimes the idea is better expressed through images, rhythm, and motion.",
    Visual: CreativeVisual,
  },
  { word: "Explore.", copy: "Trying unfamiliar things. Discovering possibilities along the way.", Visual: ExplorationVisual },
] as const;
const CLOSING = "Different interests. One curiosity.";

/** Desktop + motion only: the pinned, scroll-scrubbed version. */
const STAGE_MQ = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * ACT II: CURIOSITY. One sticky stage, scroll-scrubbed (never locked):
 * statement → DEVELOP → CREATE → EXPLORE → one closing line.
 * Phones and reduced-motion visitors get a calm stacked version instead.
 */
export function NarrativeIntro() {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STAGE_MQ, () => {
        const q = gsap.utils.selector(wrap);
        const words = q("[data-n-word]");
        const copies = q("[data-n-copy]");
        const visuals = q("[data-n-visual]");
        const steps = q("[data-n-step]");
        const frame = q("[data-n-frame]");
        const devLines = q("[data-dev-line]");
        const crFrames = q("[data-cr-frame]");
        const fills = q("[data-ex-fill]");
        const timecode = q("[data-cr-timecode]")[0] as HTMLElement | undefined;

        // Starting state (reverted automatically when the media query stops matching).
        gsap.set([...words, ...copies, ...visuals, frame, q("[data-n-final]")], { autoAlpha: 0 });
        gsap.set(words, { y: 50 });
        gsap.set(copies, { y: 18 });
        gsap.set(steps, { opacity: 0.25 });
        gsap.set(devLines, { autoAlpha: 0, x: -10 });
        gsap.set(q("[data-dev-cursor]"), { autoAlpha: 0 });
        gsap.set(q("[data-dev-page]"), { clipPath: "inset(0% 0% 0% 100%)" });
        gsap.set(q("[data-dev-wire]"), { opacity: 1 });
        gsap.set(q("[data-dev-content]"), { opacity: 0 });
        gsap.set(crFrames, { opacity: 0 });
        gsap.set(crFrames[0], { opacity: 1 });
        gsap.set(q("[data-cr-playhead]"), { left: "3%" });
        gsap.set(fills, { opacity: 0 });
        gsap.set(q("[data-ex-cube]"), { rotationX: -22, rotationY: -35 });
        gsap.set(q("[data-n-closing-word]"), { autoAlpha: 0, y: 14 });
        gsap.set(q("[data-n-closing]"), { autoAlpha: 0, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.out", duration: 4 },
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });

        // 0–12  The statement holds the stage.
        // 12–22 It rises and steps back, making room.
        tl.to(q("[data-n-statement]"), { y: () => -window.innerHeight * 0.36, scale: 0.5, color: "var(--muted)", duration: 10 }, 12);

        // 15–32 DEVELOP: word, frame, editor, then the code line by line.
        tl.to(words[0], { autoAlpha: 1, y: 0 }, 15)
          .to(copies[0], { autoAlpha: 1, y: 0 }, 17)
          .to(steps[0], { opacity: 1, duration: 2 }, 15)
          .to(frame, { autoAlpha: 1, duration: 3 }, 16)
          .fromTo(visuals[0], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0 }, 16)
          .to(devLines, { autoAlpha: 1, x: 0, duration: 1.5, stagger: 0.9 }, 20)
          .to(q("[data-dev-cursor]"), { autoAlpha: 1, duration: 1 }, 29);

        // 32–38 Code becomes structure, then experience.
        tl.to(q("[data-dev-page]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 3 }, 32)
          .to(q("[data-dev-wire]"), { opacity: 0, duration: 2 }, 35)
          .to(q("[data-dev-content]"), { opacity: 1, duration: 2 }, 35.5);

        // 40–46 Hand-off: DEVELOP steps back, CREATE arrives; the frame tightens.
        tl.to(words[0], { autoAlpha: 0, y: -40 }, 40)
          .to(copies[0], { autoAlpha: 0, y: -12, duration: 3 }, 40)
          .to(steps[0], { opacity: 0.25, duration: 2 }, 41)
          .to(visuals[0], { autoAlpha: 0, scale: 0.94, duration: 3 }, 40)
          .to(frame, { top: "3%", bottom: "3%", left: "-1%", right: "-1%" }, 40)
          .to(words[1], { autoAlpha: 1, y: 0 }, 42)
          .to(copies[1], { autoAlpha: 1, y: 0 }, 43.5)
          .to(steps[1], { opacity: 1, duration: 2 }, 42)
          .fromTo(visuals[1], { autoAlpha: 1, clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 4 }, 42);

        // 46–58 The playhead runs; the preview changes at deliberate cuts;
        // attention moves from the timeline to the picture.
        const clock = { s: 0 };
        tl.to(q("[data-cr-playhead]"), { left: "96%", ease: "none", duration: 12 }, 46)
          .to(
            clock,
            {
              s: 9.6,
              ease: "none",
              duration: 12,
              onUpdate: () => {
                if (!timecode) return;
                const sec = Math.floor(clock.s);
                const fr = Math.floor((clock.s - sec) * 24);
                timecode.textContent = `00:00:${String(sec).padStart(2, "0")}:${String(fr).padStart(2, "0")}`;
              },
            },
            46,
          )
          .to(crFrames[0], { opacity: 0, duration: 0.6 }, 49.6)
          .to(crFrames[1], { opacity: 1, duration: 0.6 }, 49.6)
          .to(crFrames[1], { opacity: 0, duration: 0.6 }, 54.4)
          .to(crFrames[2], { opacity: 1, duration: 0.6 }, 54.4)
          .to(q("[data-cr-timeline]"), { opacity: 0.45, duration: 3 }, 53)
          .to(q("[data-cr-preview]"), { scale: 1.015, duration: 3 }, 53);

        // 58–64 The timeline contracts into new geometry: EXPLORE.
        tl.to(words[1], { autoAlpha: 0, y: -40 }, 58)
          .to(copies[1], { autoAlpha: 0, y: -12, duration: 3 }, 58)
          .to(steps[1], { opacity: 0.25, duration: 2 }, 59)
          .to(visuals[1], { autoAlpha: 0, scaleX: 0.55, scaleY: 0.8, duration: 3.5 }, 58)
          .to(frame, { top: "-2%", bottom: "-2%", left: "17.5%", right: "17.5%" }, 58)
          .to(words[2], { autoAlpha: 1, y: 0 }, 60)
          .to(copies[2], { autoAlpha: 1, y: 0 }, 61.5)
          .to(steps[2], { opacity: 1, duration: 2 }, 60)
          .fromTo(visuals[2], { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1 }, 60);

        // 64–76 The idea takes shape: it turns and gains surfaces.
        tl.to(q("[data-ex-cube]"), { rotationY: 70, ease: "none", duration: 12 }, 63)
          .to(
            fills,
            { opacity: (_i: number, el: Element) => Number((el as HTMLElement).dataset.shade ?? 0.1), duration: 5, stagger: 0.8 },
            66,
          );

        // 76–84 Everything steps back; the three words line up quietly and
        // one closing line takes the stage.
        tl.to([words[2], copies[2], q("[data-n-statement]")], { autoAlpha: 0, duration: 3 }, 76)
          .to([visuals[2], frame], { autoAlpha: 0, scale: 0.96, duration: 3 }, 76)
          .to(q("[data-n-steps]"), { autoAlpha: 0, duration: 2 }, 76)
          .to(q("[data-n-final]"), { autoAlpha: 1, duration: 1 }, 78)
          .to(q("[data-n-closing-word]"), { autoAlpha: 1, y: 0, duration: 3, stagger: 0.8 }, 78)
          .to(q("[data-n-closing]"), { autoAlpha: 1, y: 0, duration: 4 }, 80.5)
          // 84–100 Hold, then release into the next chapter.
          .to({}, { duration: 16 }, 84);
      });
      return () => mm.revert();
    },
    { scope: wrap },
  );

  return (
    <section id="introduction" aria-labelledby="intro-heading" className="relative scroll-mt-0">
      <h2 id="intro-heading" className="sr-only">
        Introduction: develop, create, explore
      </h2>

      {/* ── Desktop: one sticky stage, scrubbed by scroll. ── */}
      <div ref={wrap} className="relative hidden h-[420svh] lg:motion-safe:block">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="container-page relative h-full">
            {/* Opening statement: the first focal point. */}
            <div className="absolute inset-x-[var(--gutter)] top-1/2 -translate-y-1/2">
              <p
                data-n-statement
                className="mx-auto max-w-[17ch] text-center text-[clamp(2.5rem,4.8vw,5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-balance"
              >
                {STATEMENT}
              </p>
            </div>

            {/* Discipline words, stacked in one place. */}
            <div className="absolute left-[var(--gutter)] top-[58%] w-[36%] -translate-y-1/2">
              <div className="relative h-[clamp(5rem,8.5vw,9rem)]">
                {DISCIPLINES.map((d) => (
                  <h3
                    key={d.word}
                    data-n-word
                    className="absolute inset-x-0 bottom-0 text-[clamp(3.5rem,7.4vw,8rem)] font-bold uppercase leading-[0.82] tracking-[-0.055em]"
                  >
                    {d.word}
                  </h3>
                ))}
              </div>
              <div className="relative mt-8 h-24">
                {DISCIPLINES.map((d) => (
                  <p key={d.word} data-n-copy className="absolute inset-x-0 top-0 max-w-[30ch] text-lg leading-relaxed text-muted">
                    {d.copy}
                  </p>
                ))}
              </div>
            </div>

            {/* Visual stage with the focus frame. */}
            <div className="absolute right-[var(--gutter)] top-[58%] w-[min(48%,52rem)] -translate-y-1/2">
              <div className="relative aspect-[16/10]">
                <span data-n-frame className="absolute -inset-[3%] text-ink">
                  <Brackets arm={18} />
                </span>
                {DISCIPLINES.map(({ word, Visual }, i) => (
                  <div
                    key={word}
                    className={i === 2 ? "absolute inset-y-0 left-1/2 aspect-square h-full -translate-x-1/2" : "absolute inset-0"}
                  >
                    <div data-n-visual className="size-full">
                      <Visual />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tertiary: where we are in the sequence. */}
            <ol data-n-steps className="meta absolute bottom-10 left-[var(--gutter)] flex gap-8 text-ink">
              {DISCIPLINES.map((d, i) => (
                <li key={d.word} data-n-step className="flex items-center gap-2">
                  <span className="tabular-nums">0{i + 1}</span>
                  {d.word.replace(".", "")}
                </li>
              ))}
            </ol>

            {/* Closing: three words quietly, one line dominant. */}
            <div data-n-final className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="meta flex items-center gap-4 text-muted">
                {DISCIPLINES.map((d, i) => (
                  <span key={d.word} data-n-closing-word className="flex items-center gap-4">
                    {i > 0 && <span aria-hidden className="h-px w-8 bg-line" />}
                    {d.word}
                  </span>
                ))}
              </p>
              <div data-n-closing className="mt-10 flex flex-col items-center">
                <p className="max-w-[14ch] text-[clamp(3rem,6.4vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-balance">
                  {CLOSING}
                </p>
                <ArrowLink href="/about" className="mt-12">
                  More about me
                </ArrowLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Phones, tablets and reduced motion: a calm stacked story. ── */}
      <div className="container-page flex flex-col gap-24 py-24 sm:py-32 lg:motion-safe:hidden">
        <ScrollReveal>
          <p className="mx-auto max-w-[17ch] text-center text-[clamp(2rem,7vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.04em] text-balance">
            {STATEMENT}
          </p>
        </ScrollReveal>
        {DISCIPLINES.map(({ word, copy, Visual }, i) => (
          <div key={word} className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <ScrollReveal>
              <p className="meta tabular-nums text-muted">0{i + 1} / 03</p>
              <h3 className="mt-4 text-[clamp(3.25rem,14vw,6rem)] font-bold uppercase leading-[0.85] tracking-[-0.055em]">
                {word}
              </h3>
              <p className="mt-5 max-w-[30ch] text-lg leading-relaxed text-muted">{copy}</p>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="relative">
              <div className={i === 2 ? "relative mx-auto w-[min(100%,22rem)]" : "relative"}>
                <span className="absolute -inset-3 text-ink">
                  <Brackets arm={14} />
                </span>
                <Visual />
              </div>
            </ScrollReveal>
          </div>
        ))}
        <ScrollReveal className="flex flex-col items-center text-center">
          <p className="meta text-muted">Develop. · Create. · Explore.</p>
          <p className="mt-6 max-w-[14ch] text-[clamp(2.5rem,9vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-balance">
            {CLOSING}
          </p>
          <ArrowLink href="/about" className="mt-10">
            More about me
          </ArrowLink>
        </ScrollReveal>
      </div>
    </section>
  );
}
