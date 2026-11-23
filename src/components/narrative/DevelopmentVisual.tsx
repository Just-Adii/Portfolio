import { cn } from "@/lib/utils";

/**
 * Code → structure → experience. A small editor with illustrative code
 * and the page it produces. Renders in its finished state; the narrative
 * timeline (data-dev-* hooks) reveals it step by step on desktop.
 */

type Token = [string, "k" | "t" | "s" | "p" | "c"];
// k = keyword, t = tag/name, s = string/text, p = punctuation, c = comment
const CODE: Token[][] = [
  [["// illustrative", "c"]],
  [["export function ", "k"], ["Page", "t"], ["() {", "p"]],
  [["  return ", "k"], ["(", "p"]],
  [["    <", "p"], ["main", "t"], [">", "p"]],
  [["      <", "p"], ["h1", "t"], [">", "p"], ["Hello, world", "s"], ["</", "p"], ["h1", "t"], [">", "p"]],
  [["      <", "p"], ["p", "t"], [">", "p"], ["Built to be explored.", "s"], ["</", "p"], ["p", "t"], [">", "p"]],
  [["      <", "p"], ["Button", "t"], [">", "p"], ["Start", "s"], ["</", "p"], ["Button", "t"], [">", "p"]],
  [["    </", "p"], ["main", "t"], [">", "p"]],
  [["  );", "p"]],
  [["}", "p"]],
];

const TONE: Record<Token[1], string> = {
  k: "text-ink/55",
  t: "text-ink",
  s: "text-accent",
  p: "text-ink/40",
  c: "text-ink/30 italic",
};

export function DevelopmentVisual({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[16/10] w-full", className)} aria-hidden>
      {/* Editor */}
      <div
        data-dev-editor
        className="absolute left-0 top-0 flex h-[80%] w-[80%] sm:w-[66%] flex-col overflow-hidden rounded-[6px] border border-line bg-bg shadow-[0_18px_40px_-24px_rgba(10,9,9,0.25)]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <span className="font-mono text-[0.7rem] text-ink">page.tsx</span>
          <span className="font-mono text-[0.7rem] text-muted">styles.css</span>
          <span className="meta ml-auto text-[0.6rem] text-muted">Illustrative</span>
        </div>
        <div className="flex-1 px-4 py-3 font-mono text-[clamp(0.6rem,0.85vw,0.8rem)] leading-[1.75]">
          {CODE.map((line, i) => (
            <div key={i} data-dev-line className="flex whitespace-pre">
              <span className="mr-4 w-4 select-none text-right text-ink/25 tabular-nums">{i + 1}</span>
              <span>
                {line.map(([text, kind], j) => (
                  <span key={j} className={TONE[kind]}>
                    {text}
                  </span>
                ))}
                {i === 6 && <span data-dev-cursor className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] bg-ink motion-safe:animate-pulse" />}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Rendered page: a structure layer (wireframe) under the finished layer. */}
      <div
        data-dev-page
        className="absolute bottom-0 right-0 h-[66%] w-[50%] overflow-hidden rounded-[6px] border border-line bg-bg-warm shadow-[0_24px_50px_-28px_rgba(10,9,9,0.35)]"
      >
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-1.5 w-10 rounded-full bg-line" />
          <span className="ml-auto h-1.5 w-6 rounded-full bg-line" />
        </div>
        <div className="relative h-full">
          <div data-dev-wire className="absolute inset-0 flex flex-col gap-2.5 p-4 opacity-0">
            <span className="h-5 w-3/4 border border-dashed border-ink/30" />
            <span className="h-2.5 w-1/2 border border-dashed border-ink/30" />
            <span className="mt-2 h-6 w-16 rounded-full border border-dashed border-ink/30" />
          </div>
          <div data-dev-content className="absolute inset-0 flex flex-col gap-2 p-4">
            <span className="text-[clamp(0.9rem,1.5vw,1.4rem)] font-semibold leading-none tracking-[-0.03em]">Hello, world</span>
            <span className="text-[clamp(0.55rem,0.8vw,0.75rem)] text-muted">Built to be explored.</span>
            <span className="meta mt-2 w-fit rounded-full bg-ink px-3 py-1.5 text-[0.55rem] text-bg">Start</span>
          </div>
        </div>
      </div>
    </div>
  );
}
