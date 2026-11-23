import { ArrowUpRight } from "lucide-react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/data/site";
import { getContactHref, getDirectContactHref, getSocialLinks } from "@/lib/utils";

/**
 * ACT VII: THE ENDING. Warm, still, one statement and one action.
 * `as="h1"` (the /contact page) adds the full list of contact methods.
 */
export function ContactCTA({ index = "06", as = "h2" }: { index?: string; as?: "h1" | "h2" }) {
  const isPage = as === "h1";
  // On /contact itself, never link the CTA back to /contact.
  const ctaHref = isPage ? getDirectContactHref() : getContactHref();
  const socials = getSocialLinks();

  return (
    <section aria-labelledby="contact-heading" className="mt-36 bg-bg-warm pb-16 pt-32 md:mt-56 md:pb-20 md:pt-48">
      <div className="container-page">
        <SectionLabel index={index} label="Contact" className="justify-center" />
        <div className="mt-12 flex flex-col items-center text-center md:mt-16">
          <AnimatedHeading
            id="contact-heading"
            as={as}
            lines={["Every idea", "starts somewhere."]}
            className="text-[clamp(2.75rem,8.6vw,9.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em]"
            secondary="outline"
          />
          <ScrollReveal delay={0.2}>
            <p className="mx-auto mt-10 text-xl text-muted md:text-2xl">Maybe the next one starts here.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.3} className="mt-12">
            {ctaHref ? (
              <MagneticButton
                href={ctaHref}
                className="items-center gap-3 rounded-full bg-ink py-5 pl-8 pr-7 text-[0.95rem] font-semibold uppercase tracking-[0.04em] text-bg transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--ink)_82%,var(--bg))]"
              >
                Let&apos;s make it happen
                <ArrowUpRight aria-hidden className="arrow arrow-ne size-5" strokeWidth={1.75} />
              </MagneticButton>
            ) : (
              <p className="meta rounded-full border border-line px-6 py-4 text-muted">Contact details are on their way</p>
            )}
          </ScrollReveal>
        </div>

        {isPage ? (
          <ScrollReveal delay={0.1} className="mt-24 md:mt-32">
            <ul className="grid border-t border-line sm:auto-cols-fr sm:grid-flow-col">
              {socials.map((s) => (
                <li key={s.key} className="border-b border-line sm:border-b-0 sm:border-r sm:last:border-r-0">
                  {s.href ? (
                    <a
                      href={s.href}
                      {...(s.key === "email" ? {} : { target: "_blank", rel: "noreferrer" })}
                      className="group flex items-center justify-between gap-4 py-6 sm:px-6 sm:first:pl-0"
                    >
                      <span>
                        <span className="meta block text-muted">{s.label}</span>
                        <span className="link-underline mt-2 inline-block text-lg">{s.display ?? `Open ${s.label}`}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="arrow arrow-ne size-5" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <div className="py-6 sm:px-6">
                      <span className="meta block text-muted">{s.label}</span>
                      <span className="mt-2 inline-block text-lg text-muted">Coming soon</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <p className="meta mt-8 text-center text-muted">{siteConfig.availability}</p>
          </ScrollReveal>
        ) : (
          <p className="meta mt-24 text-center text-muted md:mt-32">{siteConfig.availability}</p>
        )}
      </div>
    </section>
  );
}
