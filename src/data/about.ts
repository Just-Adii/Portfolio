/**
 * /about: "The Full Stop". One dot runs through the whole page and every
 * scene opens out of it. All wording and media live here; education comes
 * from site.ts, interests and skills from skills.ts.
 *
 *  • Lines marked DRAFT are suggested wording in the first person. Reword
 *    them until they sound like you.
 *  • Every image is a real capture of this site, or your own portrait.
 */

export type Picture = { src: string; width: number; height: number };

/**
 * An earlier version of this page. `stop` is where the full stop of its
 * headline sits, and `headline` the headline's centre, as fractions of the
 * image. The next scene opens from `stop`, so keep it exact.
 */
export type VersionImage = Picture & { stop: [x: number, y: number]; headline: [x: number, y: number] };

const dir = "/images/about";

export const about = {
  opening: {
    /** The full stop after "story" is the large disc, so it isn't typed here. */
    heading: { first: "There's more", second: "to the", serif: "story" },
    description: "The projects are what I make. This is everything that happens in between.",
  },

  versions: {
    heading: "Two earlier versions of this page",
    first: {
      label: "First version of this page",
      /** DRAFT */
      line: "It started with something simple.",
      alt: "The first version of this page, shown in negative. Its heading reads: More than just code.",
      desktop: { src: `${dir}/first-desktop.webp`, width: 1630, height: 1800, stop: [0.9188, 0.5309], headline: [0.505, 0.433] } as VersionImage,
      mobile: { src: `${dir}/first-mobile.webp`, width: 1170, height: 1965, stop: [0.7623, 0.4458], headline: [0.41, 0.394] } as VersionImage,
    },
    second: {
      label: "Second version",
      /** DRAFT */
      line: "Then I wondered what it could become.",
      alt: "The second version of this page. Its heading reads: There's more to the story.",
      desktop: { src: `${dir}/second-desktop.webp`, width: 2880, height: 1580, stop: [0.6936, 0.5344], headline: [0.35, 0.4] } as VersionImage,
      mobile: { src: `${dir}/second-mobile.webp`, width: 1170, height: 2100, stop: [0.6826, 0.3736], headline: [0.35, 0.34] } as VersionImage,
    },
    /** DRAFT */
    last: "One change led to another.",
  },

  surface: {
    heading: "You've already seen this one.",
    hint: "Move over the page, or pick a part.",
    hintTouch: "Drag across the page, or pick a part.",
    alt: "The homepage: Aditya Prakash in large type above a black-and-white portrait.",
    desktop: { src: `${dir}/home-desktop.webp`, negative: `${dir}/home-desktop-negative.webp` },
    mobile: { src: `${dir}/home-mobile.webp`, negative: `${dir}/home-mobile-negative.webp` },
    /** Real decisions, reworded from the case study in projects.ts. `at` and `r` are fractions of the image. */
    regions: [
      {
        id: "name",
        label: "The name",
        text: "Sized to its container, so it spans the page at any width.",
        desktop: { at: [0.23, 0.2], r: 0.2 },
        mobile: { at: [0.5, 0.2], r: 0.4 },
      },
      {
        id: "portrait",
        label: "The portrait",
        text: "On its own row underneath, so it never covers the type.",
        desktop: { at: [0.5, 0.6], r: 0.2 },
        mobile: { at: [0.5, 0.46], r: 0.42 },
      },
      {
        id: "dots",
        label: "The dots",
        text: "A 13-pixel grid, faded out before it reaches an edge.",
        desktop: { at: [0.28, 0.56], r: 0.17 },
        mobile: { at: [0.2, 0.42], r: 0.36 },
      },
      {
        id: "copy",
        label: "The words",
        text: "Kept to the corners, so there is one thing to look at first.",
        desktop: { at: [0.13, 0.79], r: 0.18 },
        mobile: { at: [0.42, 0.8], r: 0.42 },
      },
    ] as {
      id: string;
      label: string;
      text: string;
      desktop: { at: [number, number]; r: number };
      mobile: { at: [number, number]; r: number };
    }[],
  },

  field: {
    heading: "Three ways into an idea",
    /** DRAFT lines. `shape` picks how the dots arrange themselves. */
    states: [
      { shape: "lattice", word: "Building", line: "Understanding how something works." },
      { shape: "exposures", word: "Making", line: "Finding another way to express an idea." },
      { shape: "contours", word: "Exploring", line: "Trying something simply because it seems interesting." },
    ] as { shape: "lattice" | "exposures" | "contours"; word: string; line: string }[],
  },

  afterimage: {
    seconds: 15,
    heading: "Look at the dot.",
    intro: "Keep your eyes on it for fifteen seconds. Then the picture goes away, and you'll still see it.",
    start: "Start looking",
    running: "Keep looking.",
    doneHeading: "The picture is gone.",
    done: "What's left is in your eye, not on the page. Blink if it fades.",
    again: "Once more",
    stop: "Stop",
    alt: "A negative of Aditya's portrait, with a small dot at its centre.",
  },

  /** DRAFT. `serif` is the one emphasised phrase. */
  reflection: {
    first: "I'm still figuring out the things I want to create. But I enjoy discovering",
    serif: "what happens when I try.",
  },

  now: {
    heading: "Where I am now",
    hint: "Every full stop here opens.",
    openAll: "Open them all",
    closeAll: "Close them all",
    /** `source` must match a title in `currentlyExploring` (skills.ts). */
    interests: [
      { source: "Modern web development", label: "modern web development" },
      { source: "Video editing & visual storytelling", label: "visual storytelling" },
      { source: "Blender & 3D design", label: "Blender and 3D" },
      { source: "Software engineering projects", label: "software engineering" },
    ],
    toolbox: "And these are the tools",
  },

  ending: {
    /** No full stop, on purpose. */
    heading: { first: "Still a work", second: "in progress" },
    notYet: "Not yet.",
    dotLabel: "Add the full stop",
    primary: { href: "/projects", label: "See what I'm building" },
    secondary: { href: "/collaborate", label: "Let's create something" },
  },
};
