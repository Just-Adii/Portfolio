/**
 * The three collaboration directions (homepage + /collaborate).
 * `visual` picks the small illustration shown inside the focus frame.
 */
export type CollaborationArea = {
  id: "build" | "create" | "experiment";
  title: string;
  summary: string;
  examples: string[];
};

export const collaborationAreas: CollaborationArea[] = [
  {
    id: "build",
    title: "Build",
    summary: "Websites, applications, tools, and ideas that solve real problems.",
    examples: [
      "A website for a club, event or small initiative",
      "A small tool or app that solves a real annoyance",
      "Pairing on a side project or a course project",
    ],
  },
  {
    id: "create",
    title: "Create",
    summary: "Editing, design, motion, and expressive digital experiences.",
    examples: [
      "Editing a reel, short film or event video",
      "Motion graphics or titles for a video",
      "A 3D scene or product visual in Blender",
    ],
  },
  {
    id: "experiment",
    title: "Experiment",
    summary: "Unusual ideas, interdisciplinary projects, and possibilities worth exploring.",
    examples: [
      "Forming or joining a hackathon team",
      "Projects where code meets design, film or music",
      "An odd idea that doesn't fit a category yet",
    ],
  },
];
