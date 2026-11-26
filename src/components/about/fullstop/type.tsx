import { Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Loaded here so no other page downloads it. */
const instrumentSerif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], display: "swap" });

export function Serif({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <em className={cn(instrumentSerif.className, "font-normal normal-case tracking-[-0.02em]", className)}>{children}</em>
  );
}

/** Small labels, used only where something is being identified or measured. */
export const LABEL = "font-mono text-[0.75rem] leading-[1.5]";
