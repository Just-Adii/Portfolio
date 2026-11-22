/**
 * ─────────────────────────────────────────────────────────────
 *  CREATIVE WORKS — video edits, reels, motion, Blender, design.
 * ─────────────────────────────────────────────────────────────
 *  The three entries below are EMPTY SLOTS, marked
 *  `status: "placeholder"`. They render as honest "coming soon"
 *  frames. To publish a real piece:
 *    1. Put the thumbnail in /public/images/works/ (and an optional
 *       short muted preview clip in /public/videos/).
 *    2. Fill in the fields and change status to "published".
 *  Every field marked `?` is optional — leave it out and that part of
 *  the page simply doesn't render.
 */

export type MediaShape = "landscape" | "portrait" | "wide";

export type Work = {
  slug: string;
  title: string;
  category: string;
  /** e.g. ["Video editing", "Visual storytelling"] */
  disciplines: string[];
  status: "published" | "placeholder";
  year?: string;
  summary: string;
  /** Path under /public, e.g. "/images/works/journey-home.jpg" */
  thumbnail?: string;
  /** Short, muted, looping preview (mp4/webm) for hover playback. */
  previewVideo?: string;
  /** Full video for the detail page (file in /public/videos or a URL). */
  video?: string;
  shape: MediaShape;
  tools?: string[];
  process?: string;
  result?: string;
  lessons?: string;
  /** External link (YouTube, Instagram post, Behance…) */
  externalUrl?: string;
  featured?: boolean;
};

export const works: Work[] = [
  {
    slug: "video-edit",
    title: "Video edit",
    category: "Video editing",
    disciplines: ["Video editing", "Visual storytelling"],
    status: "placeholder",
    summary:
      "A slot for an edit, a reel or a short story told through cuts, pacing and sound.",
    shape: "landscape",
    featured: true,
  },
  {
    slug: "3d-render",
    title: "3D render",
    category: "Blender",
    disciplines: ["Blender", "3D product visual"],
    status: "placeholder",
    summary:
      "A slot for a Blender scene or a 3D product advertisement, from modelling to final render.",
    shape: "portrait",
    featured: true,
  },
  {
    slug: "motion-study",
    title: "Motion study",
    category: "Motion graphics",
    disciplines: ["Motion graphics", "Digital design"],
    status: "placeholder",
    summary:
      "A slot for motion graphics and digital design experiments: type in motion, transitions, small loops.",
    shape: "wide",
    featured: true,
  },
];

export const publishedWorks = works.filter((w) => w.status === "published");
export const featuredWorks = works.filter((w) => w.featured);

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}

export function getAdjacentWork(slug: string) {
  const i = works.findIndex((w) => w.slug === slug);
  return works[(i + 1) % works.length];
}
