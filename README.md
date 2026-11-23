# Aditya Prakash — Portfolio

An editorial, monochrome personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Motion** and **GSAP ScrollTrigger**. Every page is prerendered as static HTML, so it deploys to Vercel for free with no backend.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install        # once, downloads the dependencies
npm run dev        # starts the site at http://localhost:3000
```

Edit any file and the browser updates by itself.

## 2. Check and build

```bash
npm run typecheck  # TypeScript errors
npm run lint       # code-quality checks
npm test           # small automated tests (links, accordion, content)
npm run build      # production build (this is what Vercel runs)
npm start          # serve the production build locally
```

## 3. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo and click **Deploy**. No settings to change.
3. Optional: once you have your own domain, add it in Vercel → *Settings → Domains*, and set an environment variable `NEXT_PUBLIC_SITE_URL` to it (for example `https://yourname.dev`). On Vercel the site already uses your production URL for SEO automatically.

---

## 4. Where to edit things

All personal content lives in **`src/data/`**. You never need to touch component code to update the site.

| What | File |
| --- | --- |
| Name, university, year, intro lines, availability, SEO title | `src/data/site.ts` |
| **Instagram, LinkedIn, GitHub, email** | `src/data/site.ts` → `socials` |
| Creative works (video, Blender, motion…) | `src/data/works.ts` |
| Software projects | `src/data/projects.ts` |
| Skills, "What I do", "Currently exploring" | `src/data/skills.ts` |
| Journal chapters ("Still figuring things out") | `src/data/journey.ts` |
| Collaboration choices (Build / Create / Experiment) | `src/data/collaboration.ts` |
| Project walkthrough beats and focus regions | `src/data/projects.ts` → `walkthrough` |

### Add your links and email

Open `src/data/site.ts` and fill in:

```ts
socials: {
  instagram: "https://instagram.com/yourhandle",
  linkedin: "https://www.linkedin.com/in/yourname",
  github: "https://github.com/yourname",
  email: "you@example.com",
},
```

Empty values are never turned into fake links. The site shows "Link coming soon" instead, and GitHub stays hidden until you add it. Once an email is set, every "Let's make it happen" button opens an email to you. If there's no email, the buttons go to LinkedIn, then Instagram, then the contact page.

### Add a software project

1. Put a screenshot in `public/images/projects/` (e.g. `my-app.png`, 16:10 looks best).
2. Add an entry to the `projects` array in `src/data/projects.ts`:

```ts
{
  id: 3,                          // used for "PROJECT 003"
  slug: "my-app",                 // the URL: /projects/my-app
  title: "My App",
  category: "Full-stack development",
  description: "One or two sentences.",
  status: "published",
  year: "2026",
  technologies: ["React", "Node.js"],
  thumbnail: "/images/projects/my-app.png",
  overview: "...", problem: "...", approach: "...",
  decisions: ["..."], challenges: ["..."], outcome: "...",
  githubUrl: "https://github.com/...", liveUrl: "https://...",
  featured: true,                 // also show it on the homepage
},
```

Every field after `technologies` is optional. Leave one out and that part of the case-study page doesn't appear. Delete the `next-project` placeholder whenever you like.

### Add a creative work

1. Put a thumbnail in `public/images/works/`. Optionally add a short, muted preview clip (MP4, a few seconds, ideally under 3 MB) in `public/videos/`.
2. In `src/data/works.ts`, replace one of the placeholder entries (or add a new one) and set `status: "published"`:

```ts
{
  slug: "the-journey-home",
  title: "The Journey Home",
  category: "Video editing",
  disciplines: ["Video editing", "Visual storytelling"],
  status: "published",
  year: "2026",
  summary: "What it is, in a sentence.",
  thumbnail: "/images/works/journey-home.jpg",
  previewVideo: "/videos/journey-home-preview.mp4", // plays on desktop hover
  video: "/videos/journey-home.mp4",                // or leave out and use externalUrl
  externalUrl: "https://youtube.com/...",
  shape: "landscape",            // "landscape" | "portrait" | "wide" (controls the gallery layout)
  tools: ["DaVinci Resolve"],
  process: "...", result: "...", lessons: "...",
  featured: true,
},
```

Large videos are better hosted on YouTube or Vimeo; link them with `externalUrl`.

### Change the portrait

Replace `public/images/portrait/aditya-prakash.png` with a new image under the same name. It should have a transparent background, with the subject standing on the bottom edge. Next.js optimises it automatically.

---

## The homepage story

The homepage is one narrative in seven acts. Each act has one focal point.

| Act | Component | Focal point |
| --- | --- | --- |
| I. The person | `home/Hero.tsx` | The portrait (unchanged) |
| II. Curiosity | `narrative/NarrativeIntro.tsx` | One sentence, then DEVELOP → CREATE → EXPLORE, then "Different interests. One curiosity." On desktop it's a sticky stage scrubbed by scroll; on phones and with reduced motion it's a stacked story. |
| III. Creation | `home/SelectedWorks.tsx` | A charcoal screening room. It shows "In the making" until a work is published, then switches automatically to the cinematic gallery (`showcase/CinematicGallery.tsx`). |
| IV. The thinking | `home/FeaturedProjects.tsx` → `showcase/ProjectWalkthrough.tsx` | A real interface. The focus frame moves to each beat's `focus` region. |
| V. The human side | `journal/VisualJournal.tsx` | A framed journal panel that changes per chapter |
| VI. The invitation | `collaboration/CollaborationExperience.tsx` | The visitor's chosen direction |
| VII. The ending | `home/ContactCTA.tsx` | "Every idea starts somewhere." |

**The focus frame** (`narrative/FocusFrame.tsx`) is the recurring motif: four thin corner brackets. `Brackets` sits around any element; `TrackingFocusFrame` glides between elements.

### Point the walkthrough at part of a screenshot

In `src/data/projects.ts`, each `walkthrough` beat can have `focus: { x, y, w, h }` in **percent of the image**, measured from its top-left corner, plus an optional `annotation`. Leave `focus` out to show the whole image.

### Publish a creative work

Set `status: "published"` and add a `thumbnail` in `src/data/works.ts`. The homepage swaps "In the making" for the aperture-reveal gallery automatically.

---

## 5. Animations

- **Reduced motion:** if a visitor turns on "reduce motion" in their system settings, all parallax, reveals and movement switch off and every piece of content shows immediately. Nothing to configure.
- **Timing and easing:** the shared curve is `--ease-out` in `src/app/globals.css` and `EASE_OUT` in `src/lib/utils.ts`. Reveal duration is in `src/components/ui/ScrollReveal.tsx`.
- **Hero parallax:** in `src/components/home/Hero.tsx`, the `distance` on each `ParallaxLayer` (name `-110`, portrait `70`) sets how far each layer drifts. Use `0` to turn one off.
- **Image parallax:** the `amount` prop on `ParallaxMedia` (percent of travel).
- **Magnetic buttons:** the `strength` prop on `MagneticButton` (px, default 7).
- **Dark journey transition:** `src/components/motion/ScrollTheme.tsx` is the only thing that changes the page-wide colours. The dark works section (`showcase/DarkStage.tsx`) is self-contained, so the two never conflict.
- **Intro timing:** the phase timings are labelled with percentages inside `narrative/NarrativeIntro.tsx`, and the stage height is `h-[420svh]` (taller means slower).

Which tool does what: GSAP ScrollTrigger handles scroll-linked effects (parallax, page colour), Motion handles entrances and the accordion/menu, and CSS handles hovers. They never animate the same property on the same element.

## 6. Project structure

```
src/
  app/            pages (/, /about, /works, /projects, /collaborate, /contact, detail pages), SEO files
  components/
    layout/       Navbar, MobileMenu, Footer, page intros, case-study header
    home/         homepage sections
    works/        work card + gallery
    projects/     project card + list
    about/        about-page sections, journey timeline
    ui/           reusable pieces: AnimatedHeading, ScrollReveal, ParallaxLayer, ParallaxMedia, MagneticButton, Accordion…
    motion/       GSAP setup, Motion config, scroll theme
  data/           ← your content
  fonts/          static Geist Bold used for outlined headings and the share image (SIL OFL)
public/images/    portrait, project and work images
tests/            vitest tests
```
