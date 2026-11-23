/**
 * JOURNAL — the "human side" chapters (homepage + About page).
 * Keep it honest: where you are, what you're learning, what you're
 * working toward. `detail` is extra copy shown only on /about.
 */
export type JournalChapter = {
  index: string;
  label: string;
  title: string;
  place?: string;
  body: string;
  detail?: string;
  /** One short word shown large in the visual panel. */
  keyword: string;
};

export const journey: JournalChapter[] = [
  {
    index: "01",
    label: "Where I am",
    keyword: "Here",
    title: "Computer Science Engineering",
    place: "SASTRA Deemed University · Second year",
    body: "Studying the fundamentals of computing while finding the directions I want to go deeper in.",
  },
  {
    index: "02",
    label: "What I'm learning",
    keyword: "Learning",
    title: "Development, visual tools, and creative exploration.",
    body: "Building with React and Next.js, editing videos, experimenting with motion, and learning Blender, mostly to understand how things work and how visuals tell a story.",
    detail: "This portfolio is the first finished piece of that work.",
  },
  {
    index: "03",
    label: "What I'm building toward",
    keyword: "Next",
    title: "Filling the empty frames.",
    body: "More finished projects, software and creative, to take the place of the placeholders on this site. One at a time.",
  },
];
