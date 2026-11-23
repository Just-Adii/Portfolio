import { cn } from "@/lib/utils";

/**
 * An idea taking shape: a wireframe cube that gains surfaces as it turns.
 * Pure CSS 3D. Renders finished (surfaced, turned); the narrative
 * timeline (data-ex-* hooks) starts it as bare wireframe on desktop.
 */
const FACES = [
  { t: "rotateY(0deg)", shade: 0.06 },
  { t: "rotateY(90deg)", shade: 0.16 },
  { t: "rotateY(180deg)", shade: 0.06 },
  { t: "rotateY(-90deg)", shade: 0.1 },
  { t: "rotateX(90deg)", shade: 0.03 },
  { t: "rotateX(-90deg)", shade: 0.22 },
];

export function ExplorationVisual({ className }: { className?: string }) {
  return (
    <div className={cn("@container relative aspect-square w-full", className)} aria-hidden>
      {/* Ground shadow */}
      <span className="absolute bottom-[14%] left-1/2 h-[7%] w-[46%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-[6px]" />
      <div className="absolute inset-0 grid place-items-center [perspective:900px]">
        <div
          data-ex-cube
          className="relative size-[40cqw] [transform-style:preserve-3d]"
          style={{ transform: "rotateX(-22deg) rotateY(38deg)" }}
        >
          {FACES.map((f, i) => (
            <span
              key={i}
              className="absolute inset-0 border border-ink/70 [backface-visibility:visible]"
              style={{ transform: `${f.t} translateZ(20cqw)` }}
            >
              <span data-ex-fill className="absolute inset-0 bg-ink" style={{ opacity: f.shade }} data-shade={f.shade} />
            </span>
          ))}
        </div>
      </div>
      {/* Annotations */}
      <span className="meta absolute left-0 top-[6%] text-[0.6rem] text-muted">Wireframe</span>
      <span className="meta absolute bottom-[4%] right-0 text-[0.6rem] text-muted">Surface</span>
      <span className="absolute left-[14%] top-[9%] h-px w-[16%] bg-line" />
      <span className="absolute bottom-[7%] right-[13%] h-px w-[16%] bg-line" />
    </div>
  );
}
