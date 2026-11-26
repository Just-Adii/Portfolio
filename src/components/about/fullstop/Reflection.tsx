import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { about } from "@/data/about";
import { Serif } from "./type";

const { reflection } = about;

/** Scene six. One sentence, set large, hung from its dot. Nothing else. */
export function Reflection() {
  return (
    <section aria-label="A short reflection" data-tone="light" className="bg-bg-warm">
      <div className="container-page flex min-h-[86svh] items-center py-28">
        <ScrollReveal y={8} className="relative pl-[0.9em] text-[clamp(2rem,7.6vw,3.25rem)] lg:text-[clamp(3.25rem,5.7vw,6.5rem)]">
          <span aria-hidden className="absolute left-0 top-[0.42em] size-[0.3em] rounded-full bg-accent" />
          <p className="max-w-[22ch] leading-[1.06] tracking-[-0.042em] text-balance">
            {reflection.first} <Serif className="text-[1.08em] leading-none sm:whitespace-nowrap">{reflection.serif}</Serif>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
