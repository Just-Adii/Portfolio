import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  note?: string;
  className?: string;
  /** Tone: paper on light pages, charcoal for dark contexts. */
  tone?: "light" | "dark";
};

/**
 * An honest empty media slot. Reads as a deliberate editorial frame,
 * never as a finished piece: a large ghost index, the discipline, and
 * a plain "coming soon" note. Fills its parent.
 */
export function PlaceholderFrame({ index, label, note = "Media coming soon", className, tone = "light" }: Props) {
  return (
    <div
      className={cn(
        "relative flex size-full flex-col justify-between p-5 sm:p-7",
        tone === "light" ? "bg-[#efeeeb] text-ink" : "bg-[#222] text-paper",
        className,
      )}
    >
      {/* Fine crop marks: the frame of an image not placed yet. */}
      <span aria-hidden className="pointer-events-none absolute inset-3 sm:inset-4">
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map(
          (pos) => (
            <span key={pos} className={cn("absolute size-3 border-current opacity-30", pos)} />
          ),
        )}
      </span>
      <span className="meta relative opacity-55">{label}</span>
      <span
        aria-hidden
        className="relative self-end text-[clamp(5rem,14vw,13rem)] font-semibold leading-[0.8] tracking-[-0.06em] opacity-[0.09] tabular-nums"
      >
        {index}
      </span>
      <span className="meta relative opacity-55">{note}</span>
    </div>
  );
}
