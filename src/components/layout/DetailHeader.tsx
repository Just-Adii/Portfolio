import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type Props = {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  status?: string;
  summary: string;
  facts: { label: string; value: ReactNode }[];
  actions?: ReactNode;
};

/** Opening of a work / project case study. */
export function DetailHeader({ backHref, backLabel, eyebrow, title, status, summary, facts, actions }: Props) {
  return (
    <header className="container-page pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4rem)]">
      <Link href={backHref} className="group meta inline-flex items-center gap-2 text-muted transition-colors hover:text-ink">
        <ArrowLeft aria-hidden className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.75} />
        <span className="link-underline">{backLabel}</span>
      </Link>

      <div className="grid gap-12 pt-14 md:grid-cols-12 md:gap-x-8 md:pt-20">
        <div className="md:col-span-8">
          <p className="meta flex flex-wrap items-center gap-3 text-muted">
            <span>{eyebrow}</span>
            {status && <span className="rounded-full border border-line px-2.5 py-1">{status}</span>}
          </p>
          <AnimatedHeading
            as="h1"
            immediate
            delay={0.05}
            lines={[title]}
            className="mt-6 text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em]"
          />
          <ScrollReveal delay={0.25}>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">{summary}</p>
            {actions && <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">{actions}</div>}
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.35} className="md:col-span-3 md:col-start-10 md:self-end">
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-5 md:grid-cols-1">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="meta text-muted">{f.label}</dt>
                <dd className="mt-1.5">{f.value}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </header>
  );
}

/** A labelled text block in a case study. Renders nothing without content. */
export function DetailBlock({ index, title, children }: { index: string; title: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <ScrollReveal className="grid gap-5 border-t border-line py-10 md:grid-cols-12 md:gap-x-8 md:py-14">
      <h2 className="flex gap-4 md:col-span-4">
        <span className="meta pt-1.5 tabular-nums text-muted">{index}</span>
        <span className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{title}</span>
      </h2>
      <div className="prose-body md:col-span-7 md:col-start-6">{children}</div>
    </ScrollReveal>
  );
}

/** Large "next" link at the bottom of a case study. */
export function NextLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <nav aria-label={label} className="container-page pt-28 md:pt-40">
      <Link href={href} className="group block border-t border-line pt-8">
        <span className="meta text-muted">{label}</span>
        <span className="mt-4 flex items-end justify-between gap-6">
          <span className="text-[clamp(2.5rem,7vw,7rem)] font-bold uppercase leading-[0.9] tracking-[-0.05em] transition-transform duration-500 ease-(--ease-out) group-hover:translate-x-3">
            {title}
          </span>
          <ArrowRight aria-hidden className="arrow arrow-e mb-[0.6em] size-[clamp(1.75rem,3.5vw,3.5rem)] shrink-0" strokeWidth={1.25} />
        </span>
      </Link>
    </nav>
  );
}
