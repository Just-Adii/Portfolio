/**
 * SKILLS & TOOLS — edit freely. These are listed plainly, without
 * percentages. Only list what you've actually used; move things from
 * "Currently learning" up as you get comfortable with them.
 *
 * The starting lists are deliberately modest and based on the brief
 * (web development, video editing, Blender). Check and adjust them.
 */
export type SkillGroup = { title: string; note?: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Development",
    items: ["HTML & CSS", "JavaScript", "Programming fundamentals", "Problem solving"],
  },
  {
    title: "Creative tools",
    items: ["Video editing", "Blender", "Motion graphics"],
  },
  {
    title: "Currently learning",
    note: "Early days. Learning by building.",
    items: ["React & Next.js", "TypeScript", "Tailwind CSS", "Web animation (GSAP, Motion)"],
  },
];

export const disciplines = [
  {
    index: "01",
    title: "Development",
    body: "Software engineering, web development, programming, and technical problem-solving.",
  },
  {
    index: "02",
    title: "Creativity",
    body: "Video editing, visual storytelling, motion design, and 3D exploration.",
  },
  {
    index: "03",
    title: "Exploration",
    body: "Learning new tools, experimenting with ideas, and connecting technical and creative disciplines.",
  },
] as const;

export const currentlyExploring = [
  { title: "Modern web development", detail: "React, Next.js and building interfaces that feel good to use." },
  { title: "Blender & 3D design", detail: "Modelling, lighting and rendering small scenes and product shots." },
  { title: "Video editing & visual storytelling", detail: "Pacing, sound and how a cut changes the meaning of a shot." },
  { title: "Software engineering projects", detail: "Turning ideas into small tools that actually work." },
] as const;
