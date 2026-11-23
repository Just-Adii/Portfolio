"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getSocialLinks } from "@/lib/utils";

export function Footer() {
  const reduced = useReducedMotion();
  const links = getSocialLinks().filter((s) => s.key !== "email" && s.href);
  const year = new Date().getFullYear();

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // Return keyboard focus to the start of the page.
    document.getElementById("top")?.focus({ preventScroll: true });
  };

  return (
    <footer className="container-page">
      <div className="meta flex flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">
          © {year} {siteConfig.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {links.map((s) => (
            <li key={s.key}>
              <a href={s.href!} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1">
                <span className="link-underline">{s.label}</span>
                <ArrowUpRight aria-hidden className="arrow arrow-ne size-3.5" strokeWidth={1.75} />
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={toTop} className="group inline-flex cursor-pointer items-center gap-1 uppercase">
              <span className="link-underline">Back to top</span>
              <ArrowUp aria-hidden className="arrow size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
