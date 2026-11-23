/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the one place for your personal details.
 * ─────────────────────────────────────────────────────────────
 *  • Paste your links into `socials`. Leave a value as "" and the
 *    site simply shows that channel as "coming soon" (no fake link).
 *  • `url` is your final domain (e.g. "https://adityaprakash.dev").
 *    Set it once you have one — it powers SEO, sitemap and sharing.
 *    You can also set NEXT_PUBLIC_SITE_URL in Vercel instead.
 */
export const siteConfig = {
  name: "Aditya Prakash",
  shortName: "AP.",
  role: "Developer · Creative Enthusiast · Explorer",
  roleLines: ["Developer.", "Creative Enthusiast.", "Explorer."],

  university: "SASTRA Deemed University",
  degree: "Computer Science Engineering",
  year: "Second Year",

  description:
    "Exploring the intersection of technology, creativity, and storytelling.",
  heroSummary:
    "Computer Science Engineering student exploring the intersection of technology, creativity, and storytelling.",
  heroNote:
    "Currently pursuing Computer Science Engineering at SASTRA Deemed University.",

  seo: {
    title: "Aditya Prakash | Developer & Creative Enthusiast",
    description:
      "Portfolio of Aditya Prakash, a Computer Science Engineering student at SASTRA Deemed University exploring software development, creative technology, and digital experiences.",
  },

  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    // On Vercel this is filled in automatically with your production domain.
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""),

  /** Shown as a small status line in the hero and contact sections. */
  availability: "Open to collaborations",

  socials: {
    instagram: "https://www.instagram.com/adii0426/",
    linkedin: "https://www.linkedin.com/in/aditya-prakash-222b37378/",
    github: "", // e.g. "https://github.com/yourname"  (hidden everywhere until set)
    email: "", // e.g. "you@example.com"
  },
} as const;

export type SocialKey = keyof typeof siteConfig.socials;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/works", label: "Works" },
  { href: "/projects", label: "Projects" },
  { href: "/collaborate", label: "Collaborate" },
  { href: "/contact", label: "Contact" },
] as const;
