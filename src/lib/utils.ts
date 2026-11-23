import { siteConfig, type SocialKey } from "@/data/site";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Zero-padded index: 1 → "01", or with width 3 → "001". */
export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export type SocialLink = {
  key: SocialKey;
  label: string;
  /** Resolved href, or null when the owner hasn't configured it yet. */
  href: string | null;
  /** Visible handle/address, when it helps (email). */
  display?: string;
};

const SOCIAL_LABELS: Record<SocialKey, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  github: "GitHub",
  email: "Email",
};

/**
 * Social links in display order. GitHub is only included when configured
 * (per the brief); the others appear as "coming soon" text until filled in.
 */
export function getSocialLinks(): SocialLink[] {
  const s = siteConfig.socials;
  const order: SocialKey[] = ["instagram", "linkedin", "github", "email"];
  return order
    .filter((key) => key !== "github" || Boolean(s.github))
    .map((key) => {
      const raw = s[key].trim();
      if (!raw) return { key, label: SOCIAL_LABELS[key], href: null };
      if (key === "email") {
        return { key, label: SOCIAL_LABELS[key], href: `mailto:${raw}`, display: raw };
      }
      return { key, label: SOCIAL_LABELS[key], href: raw };
    });
}

/**
 * Where the primary "let's talk" CTAs should point: email first, then
 * LinkedIn, then Instagram. Returns null when nothing is configured.
 */
export function getDirectContactHref(): string | null {
  const { email, linkedin, instagram } = siteConfig.socials;
  if (email.trim()) return `mailto:${email.trim()}`;
  return linkedin.trim() || instagram.trim() || null;
}

/** Same as above, falling back to the /contact page. */
export function getContactHref() {
  return getDirectContactHref() ?? "/contact";
}

export function getSiteUrl() {
  const url = siteConfig.url.trim().replace(/\/$/, "");
  return url || null;
}
