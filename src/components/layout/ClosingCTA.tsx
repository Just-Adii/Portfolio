import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** A small contextual close for secondary pages (the full ending lives on / and /contact). */
export function ClosingCTA({ line = "Have an idea worth exploring?" }: { line?: string }) {
  return (
    <section aria-label="Get in touch" className="container-page pt-32 md:pt-44">
      <Link
        href="/contact"
        className="group flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <span className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-none tracking-[-0.04em]">{line}</span>
        <span className="meta flex items-center gap-1.5">
          <span className="link-underline">Let&apos;s talk</span>
          <ArrowUpRight aria-hidden className="arrow arrow-ne size-4" strokeWidth={1.5} />
        </span>
      </Link>
    </section>
  );
}
