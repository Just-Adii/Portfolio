/**
 * JOURNEY — a short, honest timeline. `when` is free text so you
 * never need to invent a date: use "Now", "Ongoing", or a real year.
 * Add new milestones at the top.
 */
export type JourneyItem = {
  when: string;
  title: string;
  place?: string;
  body: string;
};

export const journey: JourneyItem[] = [
  {
    when: "Now",
    title: "Computer Science Engineering",
    place: "SASTRA Deemed University · Second year",
    body: "Studying the fundamentals of computing while finding the directions I want to go deeper in.",
  },
  {
    when: "Now",
    title: "Learning modern web development",
    place: "Self-directed",
    body: "Building with React and Next.js. This portfolio is the first piece of that work.",
  },
  {
    when: "Ongoing",
    title: "Creative practice",
    place: "Video, motion & 3D",
    body: "Editing videos, experimenting with motion and learning Blender, mostly to understand how visuals tell a story.",
  },
];
