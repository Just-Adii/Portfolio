"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT, cn } from "@/lib/utils";

export type AccordionItem = {
  id: string;
  index: string;
  title: string;
  summary: string;
  content: ReactNode;
};

type Props = { items: AccordionItem[]; defaultOpen?: string | null };

/**
 * Editorial accordion: full-width rows on hairlines. One row open at a
 * time. Buttons carry aria-expanded / aria-controls; panels are regions.
 */
export function Accordion({ items, defaultOpen = null }: Props) {
  const [open, setOpen] = useState<string | null>(defaultOpen);
  const reduced = useReducedMotion();
  const baseId = useId();

  return (
    <ul className="border-t border-line">
      {items.map((item) => {
        const isOpen = open === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <li key={item.id} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className={cn(
                  "group relative isolate grid w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-x-4 py-7 text-left sm:gap-x-8 sm:py-9",
                  "transition-colors duration-300 ease-(--ease-out)",
                )}
              >
                {/* Hover wash that grows from the row's centre line. */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-[calc(var(--gutter)*-0.5)] inset-y-0 -z-10 origin-center scale-y-0 bg-bg-warm transition-transform duration-400 ease-(--ease-out) group-hover:scale-y-100",
                    isOpen && "scale-y-100",
                  )}
                />
                <span className="meta self-start pt-[0.6em] tabular-nums text-muted sm:pt-[1.1em]">{item.index} /</span>
                <span className="min-w-0">
                  <span className="block text-[clamp(1.75rem,5.2vw,5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em] transition-transform duration-400 ease-(--ease-out) group-hover:translate-x-2">
                    {item.title}
                  </span>
                  <span className="mt-3 block max-w-[46ch] text-sm leading-relaxed text-muted sm:text-base">
                    {item.summary}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-11 place-items-center rounded-full border border-line transition-[transform,background-color,color,border-color] duration-400 ease-(--ease-out) sm:size-14",
                    isOpen
                      ? "rotate-45 border-ink bg-ink text-bg"
                      : "group-hover:border-ink group-hover:bg-ink group-hover:text-bg",
                  )}
                >
                  <Plus className="size-5" strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={reduced ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? { height: 0, opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.42, ease: EASE_OUT },
                    opacity: { duration: 0.3, ease: EASE_OUT, delay: 0.05 },
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-9 pl-[calc(2.25rem+1rem)] pr-2 sm:pb-12 sm:pl-[calc(2.5rem+2rem)]">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
