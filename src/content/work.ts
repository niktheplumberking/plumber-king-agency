/**
 * Work hub + case studies (revamp stage 1, 18 Dec 2026).
 * Every fact here comes from Nick's own words, the project notes, or a page we opened ourselves. Nothing is invented.
 * Nick, 18 Dec 2026: show United Plumbing as a labelled concept, name Paul's and Josue's sites as work samples,
 * drop Health Steps (only workflow documents were made), keep the clothing brands.
 * HONESTY RULE: the three plumber sites are built but NOT launched on the client's own domain. They are always labelled that way.
 * Results (Search Console numbers) are shown only with the client's OK: `results` stays empty until then.
 */

export type CaseStatus = "live" | "built" | "concept";

export type CaseStudy = {
  slug: string;
  name: string;
  trade: string;
  place: string;
  year: string;
  status: CaseStatus;
  /** One-line summary for cards and meta descriptions. */
  summary: string;
  /** Where the client started, in plain words. */
  start: string;
  did: string[];
  /** What the finished site does, each line checkable on the site itself. */
  features: { t: string; d: string }[];
  /** Live site, or the preview link for a built-but-not-launched site. */
  url: string;
  shot: string; // file key in /work/cases/
  shotAlt: string;
  /** Third-party listing that confirms the project (Clutch). */
  clutch?: string;
  results: { value: string; label: string; basis: string }[];
};

export const statusLabel: Record<CaseStatus, string> = {
  live: "Live client site",
  built: "Built, not launched yet",
  concept: "Concept build",
};

const clutch = "https://clutch.co/profile/plumber-king-agency";

export const cases: CaseStudy[] = [
  {
    slug: "plumbing-by-paul",
    name: "Plumbing By Paul",
    trade: "Family plumbing company",
    place: "St. Petersburg, Florida",
    year: "2026",
    status: "built",
    summary: "A 30-page website for a family plumber in St. Petersburg, built around the trust he already has: 947 Google reviews (Nov 2026) and his own crew photos.",
    start: "Paul's company had strong word of mouth and hundreds of real Google reviews, but an older website that did not show any of it on the first screen.",
    did: ["Brand research from his van, logo and real photos", "Full website design, desktop and phone", "30-page build with service and area pages", "Technical SEO and schema on every page"],
    features: [
      { t: "Trust on the first screen", d: "Google rating, licence number and his local award sit above the fold, next to a real photo of Paul and his family." },
      { t: "Call in one tap", d: "A phone button in the header and the hero, with opening hours next to it." },
      { t: "A page for every job", d: "Separate pages for each service and each area he covers, so each search lands on the right answer." },
      { t: "Fast on phones", d: "Home page measured at about 2.3 seconds to show its main content on a phone (lab test, Nov 2026)." },
    ],
    url: "https://plumbing-by-paul.vercel.app/",
    shot: "paul",
    shotAlt: "Plumbing By Paul home page: St. Pete's family plumber, with Paul, his wife and son in front of their van",
    results: [],
  },
  {
    slug: "1st-choice-plumbing",
    name: "1st Choice Plumbing Services",
    trade: "24/7 plumber",
    place: "East Los Angeles, California",
    year: "2026",
    status: "built",
    summary: "A bilingual English and Spanish website for a family-run 24/7 plumber in East LA, with a call-back form right in the first screen.",
    start: "The owner had no working website and no Google Business Profile, so customers could only find him by word of mouth and Yelp.",
    did: ["Full website design, desktop and phone", "About 40 pages, English plus Spanish pages", "Call-back form in the hero", "Technical SEO and schema"],
    features: [
      { t: "English and Spanish", d: "Key pages in both languages, because many of his customers prefer Spanish." },
      { t: "Call me back", d: "Name and phone in the first screen: two fields, one button." },
      { t: "Built around the real business", d: "Family-run, open around the clock, covering Los Angeles and Orange County, all stated the way the owner says it." },
      { t: "Stand-ins labelled", d: "Where a real photo of the owner is still missing, the site says so on the picture." },
    ],
    url: "https://first-choice-plumbing-east-la.vercel.app/",
    shot: "firstchoice",
    shotAlt: "1st Choice Plumbing home page: East LA's 24/7 plumber, rain or shine, with a call-back form",
    results: [],
  },
  {
    slug: "united-plumbing",
    name: "United Plumbing",
    trade: "24/7 plumber",
    place: "Pomona, California",
    year: "2026",
    status: "concept",
    summary: "A concept website for a 24/7 plumber in Pomona, made to show the owner what his business could look like online.",
    start: "The owner runs a busy 24/7 company with a strong social following. I built this site as a concept for him.",
    did: ["Brand and logo refresh", "Full website design, desktop and phone", "Multi-page build with motion and scroll effects"],
    features: [
      { t: "Owner up front", d: "The owner's own photo and name carry the first screen, because people call people." },
      { t: "Two ways to reach him", d: "Call, or text a photo of the problem and get a price range back." },
      { t: "Social proof that is real", d: "His actual Instagram and Facebook follower counts, not made-up badges." },
      { t: "Spanish speakers welcome", d: "'Hablamos Español' shown where customers look first." },
    ],
    url: "https://united-plumbing-pomona.vercel.app/",
    shot: "united",
    shotAlt: "United Plumbing concept home page: 24/7 plumber in Pomona, CA, with the owner in a blue work shirt",
    results: [],
  },
  {
    slug: "mindxbridge",
    name: "MindXBridge",
    trade: "Research incubator",
    place: "Ireland and Saudi Arabia",
    year: "2025 to 2026",
    status: "live",
    summary: "Brand and online store for a research incubator that helps students and doctors publish, in English and Arabic.",
    start: "A new research mentoring business with no brand and no website, selling programmes and editing services to students and clinicians.",
    did: ["Complete brand", "Website and online store design and build", "SEO and AI-search work (from Dec 2026)", "Google Business Profile set-up (verification in progress)"],
    features: [
      { t: "One clear offer", d: "The first screen says what it is: a research incubator and publication pipeline." },
      { t: "Sells online", d: "Programmes and editing services can be bought on the site." },
      { t: "Two languages", d: "English and Arabic versions for students in Ireland and Saudi Arabia." },
      { t: "Proof of trust", d: "The universities their students come from run along the first screen." },
    ],
    url: "https://mindxbridge.com/",
    shot: "mindxbridge",
    shotAlt: "MindXBridge home page: your complete research incubator and publication pipeline, with a glowing blue brain",
    clutch,
    results: [],
  },
  {
    slug: "courthub",
    name: "CourtHub",
    trade: "Padel courts and store",
    place: "Dubai, United Arab Emirates",
    year: "2026",
    status: "live",
    summary: "An English and Arabic online store for a company that builds padel courts and sells rackets in the UAE.",
    start: "Court Hub Group builds padel courts and sells gear, and needed one site to do both, in two languages, taking card payments in dirhams.",
    did: ["Online store design and build", "English and Arabic versions", "Card checkout in dirhams, product admin, Instagram product import"],
    features: [
      { t: "Two businesses, one site", d: "Court building and the gear shop each get a clear path from the first screen." },
      { t: "Sells in dirhams", d: "Card checkout in the local currency." },
      { t: "Easy to update", d: "Products can be added by hand or pulled from their Instagram." },
      { t: "Arabic and English", d: "Both languages, switched from the menu." },
    ],
    url: "https://courthub.ae/",
    shot: "courthub",
    shotAlt: "CourtHub home page: build your court, with a featured padel racket",
    clutch,
    results: [],
  },
  {
    slug: "rizm",
    name: "RIZM Technologies",
    trade: "Software and app studio",
    place: "Saudi Arabia",
    year: "2026",
    status: "live",
    summary: "Website and online presence for a Saudi software and app studio, Arabic first. A full redesign by me is in progress.",
    start: "RIZM builds apps, websites and business software for Saudi companies, and needed a website that speaks to them in Arabic first.",
    did: ["Website design and build (first version)", "Arabic-first content with English pages", "Redesign of the full site in progress"],
    features: [
      { t: "Arabic first", d: "Built for Saudi buyers, with English as the second language." },
      { t: "Clear services", d: "Apps, websites and business software, each explained in plain words." },
    ],
    url: "https://rizmtech.si/",
    shot: "rizm",
    shotAlt: "RIZM home page in Arabic: your digital transformation partner, with a glass cube",
    clutch,
    results: [],
  },
];

/** Earlier work with no single page or link to show. */
export const earlier = {
  name: "Clothing and e-commerce brands",
  what: "Before plumbing, I spent years building online stores for clothing brands and e-commerce companies: store design, product pages that sell, and the brand look and feel.",
};

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
export const caseShot = (c: CaseStudy) => ({
  desk: `/work/cases/${c.shot}-desk-1440.webp`,
  deskSmall: `/work/cases/${c.shot}-desk-720.webp`,
  phone: `/work/cases/${c.shot}-phone-780.webp`,
});
