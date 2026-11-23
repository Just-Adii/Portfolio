"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_OUT, cn, getSocialLinks, pad } from "@/lib/utils";

/** Phone/tablet navigation: a full-screen sheet behind an accessible toggle. */
export function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      // Keep focus inside the sheet.
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [buttonRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a[href]")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const socials = getSocialLinks().filter((s) => s.href);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 -mr-2 flex h-11 items-center gap-3 px-2"
      >
        <span className="meta">{open ? "Close" : "Menu"}</span>
        <span aria-hidden className="relative block h-2.5 w-5">
          <span
            className={cn(
              "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ease-(--ease-out)",
              open && "translate-y-[5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-(--ease-out)",
              open && "-translate-y-[4px] -rotate-45",
            )}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="fixed inset-0 z-40 flex flex-col bg-bg pt-(--nav-h)"
          >
            <nav aria-label="Mobile" className="container-page flex flex-1 flex-col justify-between pb-10 pt-8">
              <ul className="flex flex-col">
                {[{ href: "/", label: "Home" }, ...navLinks].map((link, i) => {
                  const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <li key={link.href} className="overflow-hidden border-b border-line">
                      <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.12 + i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="flex items-baseline gap-4 py-4"
                        >
                          <span className="meta w-6 tabular-nums text-muted">{pad(i + 1)}</span>
                          <span
                            className={cn(
                              "text-[clamp(2.25rem,11vw,3.5rem)] font-semibold uppercase leading-none tracking-[-0.04em]",
                              !active && "text-ink/85",
                            )}
                          >
                            {link.label}
                          </span>
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
              <div className="meta mt-10 flex flex-wrap items-center justify-between gap-4 text-muted">
                <span>{siteConfig.availability}</span>
                {socials.length > 0 && (
                  <span className="flex gap-5">
                    {socials.map((s) => (
                      <a key={s.key} href={s.href!} className="text-ink" target={s.key === "email" ? undefined : "_blank"} rel="noreferrer">
                        {s.label}
                      </a>
                    ))}
                  </span>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
