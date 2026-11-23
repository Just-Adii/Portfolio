import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  note?: string;
  className?: string;
};

/**
 * An honest empty media slot. Reads as a deliberate editorial frame,
 * never as a finished piece: a large ghost index, the discipline, and
 * a plain "coming soon" note. Fills its parent.
 *
 * Content sits inside a 14% safe inset because the frame is usually
 * rendered in an oversized parallax layer whose edges are cropped.
 */
export function PlaceholderFrame({ index, label, note = "Media coming soon", className }: Props) {
  return (
    <div className={cn("relative size-full bg-[#efeeeb] text-[#0a0909]", className)}>
      <div className="absolute inset-x-5 inset-y-[14%] flex flex-col justify-between sm:inset-x-7">
        {/* Fine crop marks: the frame of an image not placed yet. */}
        <span aria-hidden className="pointer-events-none absolute -inset-2">
          {[
            "left-0 top-0 border-l border-t",
            "right-0 top-0 border-r border-t",
            "bottom-0 left-0 border-b border-l",
            "bottom-0 right-0 border-b border-r",
          ].map((pos) => (
            <span key={pos} className={cn("absolute size-3 border-current opacity-30", pos)} />
          ))}
        </span>
        <span className="meta relative opacity-60">{label}</span>
        <span
          aria-hidden
          className="relative self-end text-[clamp(4.5rem,12vw,12rem)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums opacity-[0.09]"
        >
          {index}
        </span>
        <span className="meta relative opacity-60">{note}</span>
      </div>
    </div>
  );
}
