"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/site";
import { EASE_OUT, cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const links = navLinks.filter((l) => l.href !== "/contact");

  return (
    <motion.header
      data-reveal
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.6 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Translucent backing that only appears once the page moves. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b transition-[opacity,border-color] duration-300 ease-(--ease-out)",
          "bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md",
          scrolled ? "border-line opacity-100" : "border-transparent opacity-0",
        )}
      />
      <nav
        aria-label="Primary"
        className={cn(
          "container-page relative flex items-center justify-between transition-[height] duration-300 ease-(--ease-out)",
          scrolled ? "h-15" : "h-(--nav-h)",
        )}
      >
        <div className="relative z-50 flex items-center gap-6">
          <Link
            href="/"
            aria-label={`${siteConfig.name}, home`}
            className="text-[1.35rem] font-bold leading-none tracking-[-0.05em]"
          >
            {siteConfig.shortName}
          </Link>
          <p className="meta hidden items-center gap-2 text-muted lg:flex">
            <span aria-hidden className="relative flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-accent" />
            </span>
            {siteConfig.availability}
          </p>
        </div>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "link-underline meta transition-colors duration-200",
                  isActive(link.href) ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className="group meta inline-flex items-center gap-1.5 rounded-full bg-ink py-2.5 pl-4 pr-3.5 text-bg transition-[background-color] duration-250 hover:bg-[color-mix(in_srgb,var(--ink)_82%,var(--bg))]"
            >
              Contact
              <ArrowUpRight aria-hidden className="arrow arrow-ne size-3.5" strokeWidth={1.75} />
            </Link>
          </li>
        </ul>

        <MobileMenu pathname={pathname} />
      </nav>
    </motion.header>
  );
}
