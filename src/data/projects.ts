/**
 * ─────────────────────────────────────────────────────────────
 *  SOFTWARE PROJECTS — read by the homepage, /projects and
 *  /projects/[slug]. Add, edit or remove entries here only.
 * ─────────────────────────────────────────────────────────────
 *  • status "published"   → a real, finished (or working) project.
 *  • status "placeholder" → an empty, clearly labelled slot.
 *  Optional fields (marked `?`) can be left out; that section of the
 *  case-study page just won't render.
 *  Images live in /public/images/projects/.
 */

export type Project = {
  id: number;
  slug: string;
  title: string;
  category: string;
  description: string;
  status: "published" | "placeholder";
  technologies: string[];
  year?: string;
  thumbnail?: string;
  images?: { src: string; alt: string; caption?: string }[];
  overview?: string;
  problem?: string;
  approach?: string;
  decisions?: string[];
  challenges?: string[];
  outcome?: string;
  /** Optional reflection: only shown when you write it. */
  lessons?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  /**
   * Optional guided walkthrough (homepage + case study). Each beat can
   * point the focus frame at a region of `thumbnail`, in percent:
   * { x, y, w, h } from the image's top-left. Leave `focus` out to show
   * the whole image.
   */
  walkthrough?: WalkthroughBeat[];
};

export type FocusRegion = { x: number; y: number; w: number; h: number };
export type WalkthroughBeat = {
  label: string;
  title: string;
  body: string;
  focus?: FocusRegion;
  annotation?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "personal-portfolio",
    title: "This portfolio",
    category: "Web development",
    description:
      "The site you're on. An editorial portfolio built to hold both my software projects and my creative work in one place.",
    status: "published",
    year: "2026",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Motion"],
    thumbnail: "/images/projects/portfolio-cover.png",
    overview:
      "A personal website that introduces who I am, collects my creative works and software projects, and gives people a simple way to reach me.",
    problem:
      "My interests sit between code and creative work, and a typical résumé or template site flattens that. I wanted one home that feels considered and that I can update without touching component code.",
    approach:
      "Typography, whitespace and my portrait carry the design. Motion stays restrained, with gentle reveals and a little parallax for depth. All content lives in small data files so adding a project or a reel means editing one file.",
    decisions: [
      "Next.js App Router with static generation, so every page is prerendered and fast to load.",
      "Content kept in typed data files (projects, works, skills, journey) so the homepage and detail pages share one source.",
      "GSAP ScrollTrigger only for scroll-linked effects (parallax, background change); Motion for reveals and UI state; CSS for hovers, so no two systems animate the same property.",
      "Every animation turns off under the system's reduced-motion setting, and the content stays visible.",
    ],
    challenges: [
      "Layering the oversized name behind a cut-out portrait while keeping both legible from phone to wide desktop.",
      "Making scroll effects feel smooth without hiding content or creating gaps between sections.",
    ],
    outcome:
      "A fast, accessible and responsive portfolio that's ready to grow as I add projects and creative work.",
    walkthrough: [
      {
        label: "The idea",
        title: "One home for code and creative work.",
        body: "My interests sit between code and creative work, and a template site flattens that. I wanted one place that holds both and that I can update without touching component code.",
      },
      {
        label: "The process",
        title: "Type and portrait, never in each other's way.",
        body: "The name is sized to its container so it spans the page at any width, and the portrait sits on its own row beneath it. Getting that layering right from phone to wide desktop was the main challenge.",
        focus: { x: 3, y: 9, w: 94, h: 18 },
        annotation: "Name sized to the container",
      },
      {
        label: "The result",
        title: "A fast, static site that's ready to grow.",
        body: "Every page is prerendered, motion turns off for visitors who ask for less of it, and new projects or creative work go into small data files.",
      },
    ],
    featured: true,
  },
  {
    id: 2,
    slug: "next-project",
    title: "Next project",
    category: "In progress",
    description:
      "Reserved for the next thing I build. It'll appear here with a write-up once it works.",
    status: "placeholder",
    technologies: [],
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
