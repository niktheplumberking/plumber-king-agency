/**
 * Services. Source: the "Plumber King System" section of Nick's old site (websites, plumber SEO, lead systems,
 * conversion optimization, dedicated support, speed, reputation management, reporting).
 * AI-search visibility (GEO/AEO) is written as part of how sites are built and optimised: TO-CONFIRM with Nick
 * that he sells it as part of SEO.
 */

export interface Service {
  slug: string;
  name: string;
  short: string;
  outcome: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  includes: { title: string; body: string }[];
  forWho: string[];
  faqs: { q: string; a: string }[];
  /** Long-form sections under "What's included" (added 2026-11-27 for search depth; plain facts, no invented results). */
  sections?: { heading: string; body: string[]; list?: string[] }[];
  /** How the work runs, in order. */
  steps?: { title: string; body: string }[];
  /** Guide slugs linked from this page (internal links between services and guides). */
  guides?: string[];
}

export const services: Service[] = [
  {
    slug: "plumber-website-design",
    name: "Plumber Website Design",
    short: "Custom sites built to turn a homeowner's search into a phone call.",
    outcome: "A site that makes you look like the obvious choice and makes calling you the easiest thing on the page.",
    metaTitle: "Website Design for Plumbers That Gets Calls",
    metaDescription:
      "Custom plumber websites built to convert: click-to-call on every screen, service and city pages, fast load times and SEO built in. USA and Canada.",
    intro:
      "Most plumbing websites are brochures. Yours should work like your sharpest dispatcher: answer the homeowner's question in seconds, prove you're the real deal, and put the call button under their thumb. We design and build every site for plumbing companies only, so the structure, the copy and the calls to action are made for how people actually hire a plumber.",
    includes: [
      { title: "Click-to-call everywhere", body: "A sticky call button on phones, your number in the header, and a short quote form for people who would rather text or type." },
      { title: "Service pages that rank", body: "One page per job you want more of: water heaters, drain cleaning, repiping, leak detection, emergency calls. Each one answers the questions homeowners search for." },
      { title: "City and service-area pages", body: "Pages for the towns you serve, written for the people who live there, not copy-pasted with the city name swapped." },
      { title: "Trust built in", body: "License and insurance, real reviews, real photos of your trucks and your team, your service promises and financing options: the things that decide who gets the call." },
      { title: "Fast on any phone", body: "Lightweight pages that load quickly on a cell signal, because a homeowner with water on the floor will not wait." },
      { title: "You own it", body: "Once it is paid for, the site and the content are yours." },
    ],
    sections: [
      {
        heading: "What makes a plumbing website get calls",
        body: [
          "A homeowner looking for a plumber is usually on a phone, often stressed, and comparing two or three companies in under a minute. They want to know three things fast: do you do this job, do you work in my area, and can I trust you in my home. A website that answers those three questions in the first screen, and then makes calling you one tap away, will beat a prettier site that makes people hunt.",
          "That is why we design plumber websites around the call, not around a template. Your phone number and a call button sit where a thumb can reach them on every page. Every page says what you do and where you do it in plain words. And the proof that you are the real deal, your license, insurance, reviews and real photos, shows up before the homeowner has a reason to leave.",
        ],
      },
      {
        heading: "The pages every plumbing website needs",
        body: ["Most plumbing sites are one long homepage. That makes it hard for Google to send you the right searches, and hard for homeowners to find what they came for. A site that brings in jobs usually has:"],
        list: [
          "A homepage that says who you are, where you work and how to reach you, with your best reviews near the top.",
          "One page for each job you want more of: water heaters, drain cleaning, sewer lines, repiping, leak detection, emergency calls. Each one answers the questions people ask before they call.",
          "Real pages for the towns you serve, written about the work you do there, not copies with the town name swapped.",
          "An about page with your real team, your license and insurance, and how long you have been in business.",
          "A short contact page and quote form, plus clear emergency and after-hours details if you offer them.",
        ],
      },
      {
        heading: "Built for search from day one",
        body: [
          "A website that nobody finds cannot bring you calls. So SEO is built into every site we design, not added later: page titles and headings written around what homeowners actually search, a clean structure Google can read, schema markup that tells search engines your business name, services and service area, fast load times on a cell signal, and a sitemap submitted to Google Search Console.",
          "We also write the pages so AI assistants like ChatGPT and Google's AI Overviews can understand your business: clear answers, consistent business details, and no vague filler. If you want to grow beyond the launch, our plumber SEO and AI SEO services pick up from there.",
        ],
      },
      {
        heading: "Why a plumbers-only web design agency",
        body: [
          "A general web design agency builds restaurant sites on Monday, law firm sites on Tuesday and your site on Wednesday. It has to learn your trade on your project. We only build websites for plumbing companies in the USA and Canada, so the page structure, the wording and the calls to action are already made for how people hire a plumber: emergencies, service areas, licenses, financing, and homeowners who want a real person to pick up the phone.",
          "It also means we know what to leave out. Stock photos of smiling models in clean overalls, long paragraphs about your mission, and sliders nobody watches all push the call button further down the page. Your site should look like your company, because the homeowner is about to let your team into their house.",
        ],
      },
      {
        heading: "What you get, and what you own",
        body: [
          "Most builds take 1 to 2 weeks from start to launch, sometimes less. What slows a build down is usually waiting on logins, photos or details, so we keep what we need from you short. We write the copy for you from a strategy call, and you review and approve it before anything goes live.",
          "Once the site is paid for, it is yours: the site and its content belong to your business. Every website comes with 3 months of support after launch, written into the contract, and there is no long-term contract by default. If you want ongoing SEO, maintenance or upgrades after that, we can agree a plan that fits you.",
        ],
      },
    ],
    steps: [
      { title: "1. Free strategy call", body: "A free 30-minute call about your business, the jobs you want more of and the areas you serve. We look at your current site and the plumbers who show up above you." },
      { title: "2. Plan and copy", body: "We map out the pages your site needs and write the copy for you, built around the searches that turn into jobs. You review and approve it." },
      { title: "3. Design and build", body: "A custom design in your brand colors, built fast and mobile-first, with click-to-call, quote forms, schema markup and SEO basics in place." },
      { title: "4. Check and launch", body: "We test every page on phones and desktops, check speed and forms, submit your sitemap to Google, and launch. Most builds take 1 to 2 weeks." },
      { title: "5. Support after launch", body: "3 months of support after launch is in the contract: if something breaks, we fix it. Ongoing SEO and maintenance plans are available if you want to keep growing." },
    ],
    guides: ["how-much-does-a-plumber-website-cost", "plumber-website-checklist", "google-business-profile-for-plumbers"],
    forWho: ["Plumbers with no website or a template site that never brings in calls", "Shops ready to move off word-of-mouth alone", "Owners who want a site that looks as good as their work"],
    faqs: [
      { q: "Do I need to write the content?", a: "No. We gather what we need on the strategy call and write the copy for you, focused on the jobs you actually want. You review and approve it." },
      { q: "Can you redesign my existing site?", a: "Yes. We start with a free audit of what you have. Sometimes a rebuild is the right call, sometimes we can improve what is there. You get an honest recommendation either way." },
      { q: "How long does a plumbing website take to build?", a: "Usually 1 to 2 weeks from start to launch, sometimes less. Waiting on logins, photos or business details is what slows it down." },
      { q: "How much does a plumber website cost?", a: "It depends on how many pages you need and what else is included, so we quote per project after the free strategy call. You get the scope, price and timeline in writing before any work starts. We're taking on a small number of plumbing companies right now on a pay-after-results deal: you don't pay for the build until the site starts bringing in new customer calls." },
      { q: "Do you build websites for drain cleaning companies?", a: "Yes. Drain cleaning, sewer and rooter companies are plumbing businesses, and they get the same custom build: pages for the jobs you want most, click-to-call, quote forms and SEO basics. Price is quoted per project after the free strategy call, in writing, before any work starts." },
      { q: "Do you work with plumbers in my city?", a: "We work with plumbing companies anywhere in the USA and Canada. Everything is done online, and your site is built around the towns you actually serve." },
      { q: "Will my new website rank on Google?", a: "Every site is built with SEO in from the start, which gives you a strong base. Ranking for competitive searches also depends on your Google Business Profile, your reviews and ongoing work, so nobody can honestly promise a position by a set date." },
    ],
  },
  {
    slug: "plumber-seo",
    name: "Plumber SEO",
    short: "Show up when homeowners search Google and Maps for a plumber in your towns.",
    outcome: "Be one of the plumbers Google shows when someone in your area needs one, on the map and in the results below it.",
    metaTitle: "Plumber SEO Agency: Local SEO That Gets Calls",
    metaDescription:
      "SEO for plumbers from an agency that only works with plumbing companies: Google Business Profile, service and city pages, reviews and technical SEO. USA and Canada.",
    intro:
      "When a pipe bursts, nobody scrolls to page two. They tap one of the first plumbers in the map pack, or one of the top results under it. Plumber SEO is the work that gets your business into those spots for the jobs you want, in the towns you serve. We are an SEO agency for plumbers only: your website, your Google Business Profile and your reviews, tuned as one system so Google has every reason to show you.",
    includes: [
      { title: "Google Business Profile", body: "Categories, services, service area, photos and posts set up properly, because your profile is often the first thing a homeowner sees." },
      { title: "Local pages and keywords", body: "Pages built around the searches that turn into jobs in your area: 'emergency plumber near me', 'water heater replacement in [city]', and the rest." },
      { title: "Technical SEO", body: "Fast pages, clean structure, a sitemap submitted to Google and Bing Search Console, and schema markup so search engines know exactly who you are and where you work." },
      { title: "AI search (GEO and AEO)", body: "Clear, quotable answers and structured data so AI assistants and Google's AI Overviews can understand your business and cite it. See AI SEO for plumbers for the full picture." },
      { title: "Reviews and reputation", body: "A simple system to ask every customer for an honest Google review, so your star rating keeps working for you." },
      { title: "Plain-English reporting", body: "Calls, form leads, rankings and traffic, at launch and every month on an ongoing SEO plan, so you know what is working." },
    ],
    sections: [
      {
        heading: "What a plumber SEO agency actually does",
        body: [
          "Google decides who to show for a search like 'water heater repair near me' by looking at three things: how relevant your business is to the job, how close you are to the person searching, and how well known and trusted you are. SEO is the work of making all three as strong as they can honestly be.",
          "For a plumbing company that means a website with a page for every job you want more of, a Google Business Profile that is complete and active, a steady flow of genuine reviews, the same business details everywhere your company is listed, and a site that is fast and easy for Google to read. None of it is magic. Most plumbers simply never get all of it done, because they are busy running jobs.",
        ],
      },
      {
        heading: "The searches we go after",
        body: ["Not every search is worth the same to you. We build around the ones that turn into booked jobs:"],
        list: [
          "Emergency searches: 'emergency plumber', 'burst pipe repair', 'plumber open now'. The homeowner calls within minutes, so you need to be visible and one tap away.",
          "Job searches: 'tankless water heater installation', 'sewer line replacement', 'repiping'. These are your high-ticket jobs, and each one deserves its own page.",
          "Town searches: 'plumber in [your town]'. These need real pages for the areas you actually serve, written for the people who live there.",
          "Question searches: 'why is my water heater making noise', 'how much does it cost to replace a sewer line'. Honest answers build trust and catch homeowners before they pick a plumber.",
        ],
      },
      {
        heading: "Map pack and regular results: you need both",
        body: [
          "On most local plumbing searches Google shows a map with three businesses first, then the regular results. The map spots depend mostly on your Google Business Profile, your reviews and how close you are. The regular results depend mostly on your website: its pages, its content and how much other sites trust it.",
          "That is why we work on both at once. A great profile with a weak website rarely holds a map spot, and a strong website with an empty profile misses the calls that come straight from the map.",
        ],
      },
      {
        heading: "Why SEO for plumbers is different",
        body: [
          "Plumbing is a service-area business: you go to the customer, so Google treats you differently from a shop with a storefront, and your service area has to be set up correctly. Demand swings with the seasons, from frozen pipes in winter to water heaters failing when the cold comes in. And homeowners are letting a stranger into their home, so license, insurance, real photos and reviews matter more than clever wording.",
          "An agency that works with every kind of business has to relearn this on your dime. We only work with plumbing companies, so the page structure, the keywords and the trust signals are already made for how people hire a plumber.",
        ],
      },
      {
        heading: "What we will not do",
        body: ["Some SEO tricks work for a few weeks and then cost you for years. We do not use them:"],
        list: [
          "No keyword stuffing, and no fake keywords in your business name. Google can suspend a profile for it.",
          "No copy-paste city pages with only the town name swapped. Google treats those as spam.",
          "No fake or bought reviews. Besides breaking Google's rules, the FTC can fine businesses for them.",
          "No bought links from link farms.",
          "No ranking guarantees. Nobody controls Google, and anyone who promises page one by a set date is not being straight with you.",
        ],
      },
    ],
    steps: [
      { title: "1. Audit", body: "We look at your site, your Google Business Profile, your reviews and the plumbers who show up above you, and tell you plainly what is holding you back." },
      { title: "2. Fix the foundations", body: "Speed, page titles, structure, schema markup, a sitemap in Google Search Console and Bing Webmaster Tools, and your business details made identical everywhere." },
      { title: "3. Build the pages that bring jobs", body: "Service pages for the jobs you want most, real town pages for the areas you serve, and answers to the questions your customers ask." },
      { title: "4. Profile and reviews", body: "Your Google Business Profile completed and kept active, plus a simple way to ask every customer for an honest review." },
      { title: "5. Measure and improve", body: "We track calls, leads, rankings and traffic, report it in plain English, and put the next month's work where it will matter most." },
    ],
    guides: ["google-business-profile-for-plumbers", "how-plumbers-show-up-in-ai-search", "plumber-website-checklist"],
    forWho: ["Plumbers stuck below competitors on Google", "Shops paying for ads and wanting free organic calls too", "Owners who want more of a specific job, like water heaters or sewer lines"],
    faqs: [
      { q: "How long until SEO works?", a: "SEO is a slow build. You can often see movement in the first months, but it depends on your market and how strong your competitors are. Anyone who promises you a top ranking by a set date is not being straight with you." },
      { q: "Is SEO better than Google Ads for plumbers?", a: "They do different jobs. Ads can bring calls from the day they start, but they stop the day you stop paying. SEO takes months to build, and then keeps bringing calls without paying per click. Many plumbers use ads while SEO builds, then lean on SEO once it does." },
      { q: "Do I need a Google Business Profile for SEO?", a: "For local searches, yes. The map spots at the top of most plumbing searches come from Google Business Profiles. If you do not have one, setting it up properly is one of the first things we do." },
      { q: "Will you build pages for every town I serve?", a: "Only for towns where you really work and where we can say something real: the jobs you do there, local details, reviews from customers there. Copy-paste town pages can hurt you, so we would rather build fewer, better ones." },
      { q: "What does a full website SEO audit for a plumbing company include?", a: "We check your site's speed on phones, page titles, headings, structure, schema markup and indexing in Google Search Console, then your Google Business Profile, your reviews and the plumbers who show up above you. You get a plain-English list of what is holding you back, in order of what will bring calls soonest." },
      { q: "What is GEO or AEO?", a: "Generative Engine Optimization and Answer Engine Optimization: making your business easy for AI assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews) to understand, trust and recommend. It builds on good SEO: clear answers, consistent business details and structured data." },
    ],
  },
  {
    slug: "ai-seo-for-plumbers",
    name: "AI SEO for Plumbers",
    short: "Make your plumbing company easy for ChatGPT, Gemini and Google's AI answers to recommend.",
    outcome: "When a homeowner asks an AI assistant for a plumber in your area, give it every reason to name you.",
    metaTitle: "AI SEO for Plumbers: Get Recommended by AI",
    metaDescription:
      "AI SEO (GEO and AEO) for plumbing companies: make your business easy for ChatGPT, Gemini, Perplexity and Google AI Overviews to understand, trust and recommend.",
    intro:
      "More homeowners now ask their phone instead of typing keywords: 'Who's a good plumber near me for a leaking water heater?' Assistants like ChatGPT, Gemini, Perplexity and Google's AI Overviews answer by pulling together what is published about local businesses. AI SEO is the work of making your plumbing company one of the clearest, most trustworthy answers they can find.",
    includes: [
      { title: "Your business details, identical everywhere", body: "Name, address, phone, hours and services matched across your website, Google Business Profile, Bing Places, Apple Business Connect, Yelp, Facebook and the main directories, so every source tells AI tools the same story." },
      { title: "Answer-first pages", body: "Short, direct answers to the questions homeowners actually ask, with honest price ranges and what changes them, written so an assistant can quote them." },
      { title: "Structured data", body: "Schema markup that spells out who you are, what you fix, where you work and how to reach you, in a format machines read without guessing." },
      { title: "Bing and Google both covered", body: "Some AI tools lean on Bing's results as well as Google's, so we set up Bing Webmaster Tools and Bing Places alongside Google Search Console and your Google Business Profile." },
      { title: "Reviews that say something", body: "A steady flow of genuine reviews that mention the job and the town. AI answers often summarise what customers say about you." },
      { title: "Checks in the AI tools themselves", body: "We ask the main assistants the questions your customers ask, see who they name, and report what changes over time." },
    ],
    sections: [
      {
        heading: "What AI SEO means for a plumbing company",
        body: [
          "AI SEO goes by a few names: GEO (Generative Engine Optimization), AEO (Answer Engine Optimization) or AI search optimization. They all mean the same thing for you: when an assistant writes an answer about plumbers in your area, your business is one it understands well enough, and trusts enough, to mention.",
          "It does not replace regular SEO. Assistants pull from the same places Google does: your website, your business profiles, reviews and other sites that mention you. A business that is invisible on Google is rarely the one an AI recommends. That is why AI SEO is built on top of solid plumber SEO, not instead of it.",
        ],
      },
      {
        heading: "How AI assistants pick which plumber to name",
        body: [
          "No AI company publishes the full recipe, so be wary of anyone who claims to know it. What is clear from how these tools work is that they lean on information they can find, cross-check and trust:",
        ],
        list: [
          "Clear facts: what you do, where you work, your hours and how to reach you, stated plainly on your own site.",
          "Consistency: the same details on your website, profiles and directories. Conflicting phone numbers or addresses make you harder to trust.",
          "Reputation: reviews, ratings and what other sites say about you.",
          "Direct answers: pages that answer a question in the first few lines are easier to quote than a wall of sales copy.",
          "Access: a fast site whose important text is real text, not hidden inside images, and that does not block the crawlers AI tools use.",
        ],
      },
      {
        heading: "What we can and cannot promise",
        body: [
          "We cannot make ChatGPT or Google's AI name your business. Nobody can, and answers change from one question to the next. What we can do is remove every reason an assistant might have to skip you, and give it clear, consistent, trustworthy information to work with. Then we check the main assistants regularly and tell you honestly what they say.",
          "We also skip the tricks: hundreds of near-identical AI-written pages, fake reviews, or text hidden for bots. They can get a site demoted by Google, and fake reviews can bring fines from the FTC.",
        ],
      },
    ],
    steps: [
      { title: "1. See what AI says today", body: "We ask ChatGPT, Gemini, Perplexity and Google's AI answers the questions your customers ask, and note who gets named and what they say about you." },
      { title: "2. Fix your business facts", body: "Your name, address, phone, hours and services made identical across your website and the profiles and directories AI tools draw from." },
      { title: "3. Build answer-first content", body: "Service pages and question pages that answer clearly, plus schema markup that describes your business in machine-readable form." },
      { title: "4. Grow your reputation", body: "Reviews that mention real jobs and towns, and mentions of your business on other trustworthy sites." },
      { title: "5. Re-check and report", body: "We repeat the AI checks over time and report what changed, in plain English, alongside your Google results." },
    ],
    guides: ["how-plumbers-show-up-in-ai-search", "google-business-profile-for-plumbers"],
    forWho: ["Plumbers who want to show up in AI search before their competitors do", "Shops already doing SEO that want AI answers covered too", "Owners who have asked ChatGPT for a plumber in their town and not seen their name"],
    faqs: [
      { q: "What is AI SEO for plumbers?", a: "It is making your plumbing company easy for AI assistants like ChatGPT, Gemini, Perplexity and Google's AI Overviews to understand, trust and recommend. It builds on regular SEO: clear answers on your site, consistent business details everywhere, genuine reviews and structured data." },
      { q: "Is AI SEO the same as GEO and AEO?", a: "Yes, for a plumbing company they mean the same thing. GEO stands for Generative Engine Optimization and AEO for Answer Engine Optimization. Different people use different names for the same work." },
      { q: "Can you guarantee ChatGPT will recommend my business?", a: "No, and nobody honest can. AI answers change from question to question. We make your business as easy as possible to recommend and check the main assistants regularly, so you can see what changes." },
      { q: "Do I still need regular SEO?", a: "Yes. AI assistants draw on the same sources as search engines. A business that does not show up on Google or Bing is rarely the one an AI names, so we build AI SEO on top of solid local SEO." },
    ],
  },
  {
    slug: "plumber-lead-generation",
    name: "Lead Capture & Follow-up",
    short: "Never miss a job: every call, form and text captured and sent to your phone.",
    outcome: "Every lead lands on your phone in seconds, so you call back before the homeowner calls the next plumber.",
    metaTitle: "Plumber Lead Capture: Never Miss a Job",
    metaDescription:
      "Lead capture and follow-up for plumbing companies: quote forms, instant lead alerts to your phone, and conversion testing so more visitors become booked jobs.",
    intro:
      "A homeowner with a leak usually contacts more than one plumber. The one who answers first tends to win. We set up your website so that every inquiry is captured and sent straight to you, and we keep improving the page so more visitors reach out.",
    includes: [
      { title: "Short quote forms", body: "Two or three fields, not ten. Asking less gets you more inquiries." },
      { title: "Instant alerts", body: "New leads sent to your phone and email the moment they come in." },
      { title: "Conversion testing", body: "We test headlines, buttons and layouts to squeeze more calls out of the visitors you already get." },
      { title: "Tracking that tells the truth", body: "Calls and forms tracked so you know which pages and searches bring in work." },
    ],
    forWho: ["Plumbers getting traffic but not enough calls", "Busy owners who miss calls while on a job", "Shops that want to know where their jobs come from"],
    faqs: [
      { q: "Will this work with how I take bookings today?", a: "Usually yes. On the strategy call we look at how you take calls and bookings now and connect the site to it." },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
