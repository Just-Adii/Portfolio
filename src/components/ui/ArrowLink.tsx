import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  direction?: "ne" | "e" | "s";
  className?: string;
};

const ICONS = { ne: ArrowUpRight, e: ArrowRight, s: ArrowDown };

/** Uppercase text link with a drawing underline and a nudging arrow. */
export function ArrowLink({ href, children, direction = "ne", className }: Props) {
  const Icon = ICONS[direction];
  const external = /^https?:/.test(href);
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Icon aria-hidden className={`arrow arrow-${direction} size-[1.05em]`} strokeWidth={1.5} />
    </>
  );
  const cls = cn("group meta inline-flex items-center gap-1.5", className);

  if (external || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
