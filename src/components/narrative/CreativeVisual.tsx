import { cn } from "@/lib/utils";

/**
 * A miniature edit: preview on top, timeline below, a playhead between.
 * The preview frames are an original abstract demo, not real footage.
 * Renders in its finished state (frame 03, playhead late in the clip);
 * the narrative timeline (data-cr-* hooks) plays it on desktop.
 */
const CLIPS = [
  { w: 30, label: "A" },
  { w: 40, label: "B" },
  { w: 30, label: "C" },
];

export function CreativeVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex aspect-[16/10] w-full flex-col gap-3", className)} aria-hidden>
      {/* Preview */}
      <div data-cr-preview className="relative flex-[1.65] overflow-hidden rounded-[6px] bg-charcoal">
        {/* Frame 01: horizon */}
        <div data-cr-frame className="absolute inset-0 opacity-0">
          <span className="absolute left-1/2 top-[62%] aspect-square w-[16%] -translate-x-1/2 -translate-y-[62%] rounded-full bg-paper/90" />
          <span className="absolute inset-x-0 top-[62%] h-px bg-paper/50" />
          <span className="absolute inset-x-0 bottom-0 top-[62%] bg-[#111]" />
        </div>
        {/* Frame 02: type in frame */}
        <div data-cr-frame className="absolute inset-0 grid place-items-center opacity-0">
          <span className="text-outline text-[clamp(2rem,5.5vw,5rem)] font-bold uppercase leading-none tracking-[-0.05em] [--ink:#f8f8f8]">
            Frame
          </span>
        </div>
        {/* Frame 03: aperture */}
        <div data-cr-frame className="absolute inset-0 grid place-items-center">
          {[78, 56, 34, 14].map((s, i) => (
            <span
              key={s}
              className="absolute rounded-full border border-paper/40"
              style={{ width: `${s}%`, aspectRatio: "1", background: i === 3 ? "rgba(248,248,248,0.9)" : undefined }}
            />
          ))}
        </div>
        <span className="meta absolute left-3 top-3 text-[0.55rem] text-paper/60">Preview · abstract demo</span>
        <span data-cr-timecode className="absolute right-3 top-3 font-mono text-[0.65rem] tabular-nums text-paper/70">
          00:00:07:18
        </span>
      </div>

      {/* Timeline */}
      <div data-cr-timeline className="relative flex flex-1 flex-col gap-1.5 rounded-[6px] border border-line bg-bg px-3 py-2.5">
        <div className="flex justify-between font-mono text-[0.55rem] text-muted tabular-nums">
          {["00:00", "00:03", "00:06", "00:09"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="flex h-[34%] gap-[3px]">
          {CLIPS.map((c, i) => (
            <span
              key={c.label}
              className={cn(
                "flex items-center rounded-[3px] px-2 font-mono text-[0.55rem]",
                i === 1 ? "bg-ink text-bg" : "bg-ink/15 text-ink/70",
              )}
              style={{ width: `${c.w}%` }}
            >
              V{i + 1}
            </span>
          ))}
        </div>
        <div className="flex h-[26%] items-center gap-[2px]">
          {Array.from({ length: 64 }, (_, i) => (
            <span
              key={i}
              className="w-full rounded-[1px] bg-ink/25"
              style={{ height: `${22 + Math.round(Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 78)}%` }}
            />
          ))}
        </div>
        {/* Playhead */}
        <span data-cr-playhead className="absolute inset-y-1.5 left-[78%] w-px bg-accent">
          <span className="absolute -left-[3px] -top-0.5 size-[7px] rotate-45 bg-accent" />
        </span>
      </div>
    </div>
  );
}
