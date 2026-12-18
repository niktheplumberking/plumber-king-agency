/**
 * Nick Sukunda's three "about" folders (home page) and the three pages they open (Nick, 2026-10-18).
 * Facts come from Nick's own words (2026-10-14 to 2026-10-18) and from the project repos on his GitHub.
 * Client results we cannot back with a source are left out on purpose: the site must not mislead (US law).
 * 2026-10-18 Nick confirmed he can back up: MindXBridge ~$150,000, Health Steps' company is multi-billion-dollar, and that
 * MindXBridge, Health Steps, RIZM and CourtHub are our projects where we helped their growth. SmartThings and Gray Berlin
 * stay unnamed for now. "Multi-billion-dollar" describes the company, never a result we produced.
 */

export const founderFull = "Nick Sukunda";

/**
 * Nick's 13 hand-picked photos (Nick, 2026-10-20: "completely new content… integrated throughout the website").
 * Batch 3 rule (Nick 2026-10-20): every picture appears once on the whole site, so each one has exactly one slot.
 * The older ones are AI-made from real photos of him (disclosed on the legal pages only); `real*` entries (Nick, 2026-12-14)
 * are untouched photos from his Bangkok and Dubai trip, chosen to replace AI pictures where no work scene is needed. `w` is the large file's width; each has a small
 * file at `s` px wide. Portraits are 4:5, the three wide ones 16:9. Alt text names no venue: the pictures were generated.
 */
export type NickPhoto = { key: string; w: number; s: number; h: number; alt: string; pos?: string };
const P = (key: string, alt: string, pos?: string): NickPhoto => ({ key, w: 1200, s: 640, h: 1490, alt, pos });
const L = (key: string, alt: string, pos?: string): NickPhoto => ({ key, w: 1920, s: 960, h: 1072, alt, pos });
export const nick = {
  shelves: L("shelves", "Nick Sukunda smiling at home in front of white shelves", "53% 40%"),
  studio: L("studio", "Nick Sukunda at his desk at night under purple light, arms crossed", "50% 30%"),
  pool: L("pool", "Nick Sukunda holding a pool cue next to a pool table", "50% 40%"),
  deskBack: P("desk-back", "Nick Sukunda at his desk, working on a website on his monitor", "50% 40%"),
  deskWave: P("desk-wave", "Nick Sukunda at his desk, talking to the camera", "50% 30%"),
  deskPoint: P("desk-point", "Nick Sukunda at his desk, smiling and pointing at a website on his monitor", "50% 30%"),
  figma: P("figma", "Over Nick Sukunda's shoulder: a website design open on his laptop at a café", "50% 40%"),
  sketch: P("sketch", "Nick Sukunda sketching a website wireframe on paper at an outdoor café table", "60% 40%"),
  coworkA: P("cowork-a", "Nick Sukunda typing on his laptop with headphones round his neck, by a window over the city", "50% 40%"),
  coworkB: P("cowork-b", "Nick Sukunda working on his laptop at a long desk by a window over the city", "55% 40%"),
  wallA: P("wall-a", "Nick Sukunda drawing a website sitemap on a glass wall", "50% 25%"),
  wallB: P("wall-b", "Nick Sukunda planning a website sitemap on a glass wall", "60% 30%"),
  realFounder: P("founder", "Nick Sukunda in a pink T-shirt at his desk, in front of a window over the Bangkok skyline", "50% 35%"),
  realAbout: P("about-rooftop", "Nick Sukunda on a rooftop in Bangkok", "50% 35%"),
  realContact: P("contact-rooftop", "Nick Sukunda smiling on a rooftop in Bangkok", "50% 35%"),
  realAudit: P("audit-night", "Nick Sukunda in a pink T-shirt on a rooftop at night in Dubai", "50% 40%"),
  realStory: P("story-skyline", "Nick Sukunda pointing at the Bangkok skyline", "50% 40%"),
  realFaq: P("faq-rooftop", "Nick Sukunda on a rooftop in Bangkok, city behind him", "50% 35%"),
  realServices: P("services-night", "Nick Sukunda at night in Dubai, Burj Al Arab lit up behind him", "50% 40%"),
  ads: P("ads", "Nick Sukunda taking notes next to his laptop, which shows a grid of ad research", "50% 40%"),
} satisfies Record<string, NickPhoto>;
export const nickSrc = (p: NickPhoto) => `/nick/${p.key}-${p.w}.webp`;
export const nickSrcSet = (p: NickPhoto) => `/nick/${p.key}-${p.s}.webp ${p.s}w, /nick/${p.key}-${p.w}.webp ${p.w}w`;


export type Folder = {
  id: "me" | "work" | "story";
  label: string;
  meta: string;
  href: string;
  linkText: string;
  blurb: string;
  image?: string;
  files: { name: string; meta?: string; href: string; image?: string }[];
};

export const folders: Folder[] = [
  {
    id: "me",
    label: "About me",
    meta: "Who I am",
    href: "/about/nick-sukunda/",
    linkText: "Meet Nick Sukunda",
    blurb: "The face of the brand, and the person you talk to.",
    // Batch 3: the glass front hides the lower part, so the photo puts Nick's whole face in the visible top band.
    image: "/nick/folder-about.webp",
    files: [
      { name: "Who I am", href: "/about/nick-sukunda/#who" },
      { name: "What I do", href: "/about/nick-sukunda/#what" },
    ],
  },
  {
    id: "work",
    label: "Portfolio",
    meta: "6 projects",
    href: "/work/",
    linkText: "See my work",
    blurb: "Plumber websites and live client sites I have built.",
    // Nick's own screenshot of the MindXBridge hero (batch 3). No sheet repeats a portfolio-page picture (one use per picture).
    image: "/work/portfolio/mindxbridge-folder.webp",
    files: [
      { name: "Plumbing By Paul", meta: "Florida", href: "/work/plumbing-by-paul/" },
      { name: "1st Choice", meta: "East LA", href: "/work/1st-choice-plumbing/" },
      { name: "CourtHub", meta: "Dubai", href: "/work/courthub/" },
      { name: "MindXBridge", meta: "Brand + site", href: "/work/mindxbridge/" },
    ],
  },
  {
    id: "story",
    label: "My story",
    meta: "Where I'm going",
    href: "/about/story/",
    linkText: "Read my story",
    blurb: "How I got into web design, and what I want for plumbers.",
    files: [
      { name: "How I started", href: "/about/story/#start" },
      { name: "The next 5 years", href: "/about/story/#next" },
      { name: "For plumbers", href: "/about/story/#plumbers" },
    ],
  },
];
