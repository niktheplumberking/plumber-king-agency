/**
 * Guides: answer-first articles for plumbing business owners (SEO, GEO and AEO). General, checkable advice only;
 * no invented statistics. Each opens with a short direct answer so search engines and AI assistants can quote it.
 */
export interface Guide {
  slug: string;
  title: string;
  /** Shorter <title> for search results (the H1 keeps the full title). */
  metaTitle: string;
  description: string;
  published: string; // ISO date
  /** Last real content update (ISO date); used for dateModified and the sitemap. */
  updated?: string;
  readMinutes: number;
  answer: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
  /** The service page this guide links to in its text (internal link, added 2026-11-27). */
  service: { slug: string; label: string };
}

export const guides: Guide[] = [
  {
    slug: "plumber-website-checklist",
    service: { slug: "plumber-website-design", label: "plumber website design" },
    title: "The Plumber Website Checklist: 15 Things That Decide Whether Homeowners Call",
    metaTitle: "15-Point Plumber Website Checklist",
    description: "A practical checklist for plumbing company websites: what has to be on the page for a homeowner to trust you and call, and what to fix first.",
    published: "2026-10-14",
    readMinutes: 6,
    answer:
      "A plumber website gets calls when a homeowner can see, within a few seconds on a phone, what you fix, where you work, why they can trust you, and how to call you right now. Put a tap-to-call button on every screen, give each main service and city its own page, show real reviews and real photos, and make the site load fast on a cell signal.",
    sections: [
      {
        heading: "The first screen",
        body: ["Most visitors decide in the first screen whether to stay. On a phone, that screen has to do four jobs at once."],
        list: [
          "Say what you do and where: 'Family-run plumber serving Raleigh and Cary', not 'Welcome to our website'.",
          "Put your phone number in the header and a tap-to-call button that stays on screen as people scroll.",
          "Show one trust signal straight away, such as your Google star rating with the review count.",
          "Offer one clear next step. If you offer emergency service, say so here.",
        ],
      },
      {
        heading: "Pages that bring in the jobs you want",
        body: [
          "Google ranks pages, not websites. A single 'Services' page listing ten services will struggle to rank for any of them. Give each money-making job its own page: water heater repair and replacement, drain cleaning, sewer line repair, repiping, leak detection, emergency plumbing.",
          "Do the same for the towns you serve, but write something real for each one: the neighborhoods, the typical housing stock, the problems you see there. Thin pages with only the city name swapped help nobody.",
        ],
      },
      {
        heading: "Trust: why they pick you over the next plumber",
        body: ["Homeowners are letting a stranger into their house. Show them who is coming."],
        list: [
          "Your state credentials and coverage, stated plainly, exactly as your paperwork says.",
          "Real photos of you, your team and your trucks. Stock photos of smiling models are easy to spot.",
          "Recent Google reviews, linked to the source. Never write your own.",
          "What you promise on your work, in plain words, and financing if you offer it.",
          "Your business name, address and phone number exactly as they appear on your Google Business Profile.",
        ],
      },
      {
        heading: "Speed and the technical basics",
        body: [
          "A slow site loses calls, especially on mobile. Compress images, avoid heavy page builders where you can, and test your pages with Google's PageSpeed Insights.",
          "Behind the scenes, make sure you have a sitemap submitted to Google Search Console and Bing Webmaster Tools, a page title and description written for each page, and LocalBusiness or Plumber schema markup describing your business and service area.",
        ],
      },
      {
        heading: "What to fix first",
        body: [
          "If you can only do three things this week: add a sticky tap-to-call button for mobile, rewrite your homepage headline to say what you do and where, and put your Google rating near the top. Then build out service pages one at a time, starting with the job that makes you the most money.",
        ],
      },
    ],
  },
  {
    slug: "how-plumbers-show-up-in-ai-search",
    service: { slug: "ai-seo-for-plumbers", label: "AI SEO for plumbers" },
    title: "How Plumbers Show Up in ChatGPT, Gemini and Google AI Overviews",
    metaTitle: "How Plumbers Show Up in AI Search",
    description: "What GEO and AEO mean for a local plumbing company, and the concrete steps that make your business easier for AI assistants to recommend.",
    published: "2026-10-14",
    updated: "2026-12-08",
    readMinutes: 6,
    answer:
      "AI assistants recommend plumbers they can clearly identify and trust from what is published about them. To improve your chances, keep your business name, address and phone identical everywhere, answer common plumbing questions plainly on your own site, collect genuine reviews, and add structured data (schema) that spells out your services and service area. Nobody can promise an AI will name you, but these steps make you a much easier business to recommend.",
    sections: [
      {
        heading: "What changed",
        body: [
          "More homeowners now ask an assistant instead of typing keywords: 'Who's a good emergency plumber near me that's open now?' Tools like ChatGPT search, Gemini, Perplexity and Google's AI Overviews pull together an answer from websites, business profiles and reviews. Optimizing for that is called GEO (Generative Engine Optimization) or AEO (Answer Engine Optimization).",
          "The good news: it rewards the same things good local SEO always did, done more carefully.",
        ],
      },
      {
        heading: "Five steps that help",
        body: [],
        list: [
          "Consistency: the same business name, address, phone number and hours on your website, Google Business Profile, Bing Places, Yelp, Facebook and directories.",
          "Answer-first content: put short, direct answers to real customer questions on your site, such as 'How much does it cost to replace a water heater in Phoenix?' with honest ranges and what changes the price.",
          "Structured data: Plumber or LocalBusiness schema with your services, service area and contact details, so machines do not have to guess what you do or where.",
          "Reviews: a steady flow of genuine reviews that mention the job and the town. Never buy or write them.",
          "Crawlability: a fast site, a sitemap, and no important text hidden inside images.",
        ],
      },
      {
        heading: "Why doesn't ChatGPT mention my plumbing company when I ask for plumbers in my city?",
        body: [
          "Usually because the AI can't find enough clear, consistent information about your business to trust it over the plumbers it does name. It builds its answer from websites, business profiles, directories and reviews, so if your site is thin, your details differ from place to place, or you have few reviews, it picks someone else.",
          "Check three things first. Search your business name and see if your name, address and phone match everywhere. Read your own website and see if it plainly says which services you offer in which towns. Then look at the plumbers the AI did name: they usually have more reviews and more pages that answer real customer questions. The five steps above close those gaps. Nobody can force an AI to name you, but you can make yourself the easy choice.",
        ],
      },
      {
        heading: "What does not work",
        body: [
          "Stuffing pages with 'plumber near me' over and over, publishing hundreds of near-identical AI-written pages, or fake reviews. These can hurt you with search engines, and fake reviews can bring fines from the FTC.",
        ],
      },
    ],
  },
  {
    slug: "google-business-profile-for-plumbers",
    service: { slug: "plumber-seo", label: "plumber SEO" },
    title: "Google Business Profile for Plumbers: The Setup That Gets You Into the Map Pack",
    metaTitle: "Google Business Profile for Plumbers",
    description: "How a plumbing company should set up, audit and manage its Google Business Profile: categories, service area, address rules, reviews and a monthly check.",
    published: "2026-10-14",
    updated: "2026-12-07",
    readMinutes: 9,
    answer:
      "Choose 'Plumber' as your primary category, set your real service area, list each service you offer, upload genuine photos of your team, trucks and work, and ask every customer for an honest review that you reply to. Keep your name, address and phone identical to your website. Google says local results depend on relevance, distance and prominence, and you can't pay for a better local ranking, so a complete, active profile backed by a strong website is what gives you a real shot at the map pack.",
    sections: [
      {
        heading: "How Google decides which plumbers show in the map pack",
        body: [
          "Google says local results are based mainly on three things. Relevance: how well your profile matches what someone searched, which is why complete categories, services and descriptions matter. Distance: how far you are from the searcher or the place they typed, which you can't change. Prominence: how well known your business is, which Google says includes things like your reviews and how many websites link to you.",
          "Google also says there is no way to request or pay for a better local ranking. Anyone who promises you a guaranteed top-three spot in the map pack is promising something Google says can't be bought.",
        ],
      },
      {
        heading: "The basics that most plumbers get wrong",
        body: [],
        list: [
          "Business name: your real business name only. Adding keywords ('Bob's Plumbing Emergency Plumber Dallas Cheap') is against Google's guidelines and can get the profile suspended.",
          "Primary category: Plumber. Add secondary categories only if they truly apply, such as Water heater installation service or Drainage service.",
          "Service area: if you go to customers, set the areas you actually serve and hide your home address.",
          "Hours: keep them accurate, including emergency availability if you offer it.",
        ],
      },
      {
        heading: "Address rules for plumbers who work out of a van",
        body: [
          "Most plumbers are what Google calls a service-area business: you go to the customer, not the other way round. Google's guidelines tell service-area businesses to hide their address, so the profile shows only the areas you serve. Google also says the service area shouldn't reach much beyond about two hours' drive from where you're based.",
          "Don't use a mailbox or a rented virtual office you don't actually work from. Google's guidelines say those addresses aren't eligible, and profiles built on them are a common reason for failed verification or suspension. Use the real address you run the business from and keep it hidden.",
        ],
      },
      {
        heading: "Reviews: what you can and can't do",
        body: [
          "Reviews feed straight into prominence, so ask for them after every job. Make it easy with a direct review link or a QR code on your invoice or a follow-up text. Reply to every review, good or bad, politely and briefly.",
          "Google's review policy is strict. You can't offer a discount, gift or anything else in exchange for a review. You can't ask only the customers you think are happy and skip the rest, and you can't discourage negative reviews. Fake reviews break Google's policy, and in the US the FTC can fine businesses for them. Ask everyone, honestly, and let the rating be what it is.",
        ],
      },
      {
        heading: "Make the profile work for you",
        body: [
          "List each service with a short, plain description: drain cleaning, water heater repair and replacement, leak detection, repiping, whatever you really do. Upload real photos regularly: before and after shots, your van, your team on the job. Stock photos tell the customer nothing. Use posts to share offers or recent jobs.",
          "From the plumber audits I've done, the mistake I see most often is fake photos: stock pictures instead of the real owner, crew and vans. That's really bad for trust. Your own phone photos beat any stock image.",
        ],
      },
      {
        heading: "A 10-point Google Business Profile audit for plumbers",
        body: ["Go through these once now. Every 'no' is something to fix this week."],
        list: [
          "Is the business name exactly your real name, with no extra keywords?",
          "Is the primary category Plumber, with only secondary categories that really apply?",
          "Is your address hidden and your service area set to places you actually serve?",
          "Do your hours match reality, including emergency hours if you offer them?",
          "Does the phone number on the profile ring a person, and is it the same number as on your website?",
          "Is every service you offer listed, with a short description?",
          "Have you added real photos in the last month?",
          "Have you replied to every review, including the bad ones?",
          "Is there a simple review link that you send after every job?",
          "Does the website link go to a page that shows the same name, address and phone as the profile?",
        ],
      },
      {
        heading: "Your 15-minute monthly check",
        body: [],
        list: [
          "Reply to any new reviews you missed.",
          "Add three to five new job photos.",
          "Publish one post about a recent job or a seasonal job, like water heater checks before winter.",
          "Check that nobody has changed your hours, phone or website link. Anyone can suggest edits to a profile, so look.",
          "Look at the profile's performance numbers for calls and website clicks, and note them so you can see the trend.",
        ],
      },
      {
        heading: "What should Google Business Profile management for a plumbing company include?",
        body: [
          "Everything above can be done by the owner in about 15 minutes a month once the profile is set up properly. If you pay someone to manage it, they should be doing that same work, plus improving the website that the profile points to, and showing you calls and clicks every month.",
          "Walk away from anyone who stuffs keywords into your business name, offers to buy or write reviews, sets up a profile at an address you don't work from, or guarantees a map pack position. Each of those breaks Google's rules, and you are the one who loses the profile.",
        ],
      },
      {
        heading: "Connect it to your website",
        body: [
          "Link the profile to your homepage or a location page, and make sure that page repeats the same name, address and phone number. A strong website with clear service pages helps Google trust the profile, and the profile sends calls straight to you.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-a-plumber-website-cost",
    service: { slug: "plumber-website-design", label: "plumber website design" },
    title: "How Much Does a Plumber Website Cost? What Decides the Price",
    metaTitle: "How Much Does a Plumber Website Cost?",
    description: "What a plumbing company website costs, what pushes the price up or down, how long it takes, and the questions to ask before you pay anyone.",
    published: "2026-12-08",
    readMinutes: 6,
    answer:
      "It depends on the project. The price of a plumber website comes down to how many pages you need, who writes the copy, and what has to connect to the site, like quote forms or booking, so I quote each one on a short call once I know what you need. I work on a pay-after-results deal: you don't pay for the build until the site starts bringing in new customer calls. The build itself takes me about 7 to 10 days. Getting found on Google takes longer: plan for at least 2 to 3 months of SEO work before you judge the results.",
    sections: [
      {
        heading: "Why there's no price list",
        body: [
          "Two plumbing companies rarely need the same website. A one-truck shop that wants more drain jobs needs something different from a team that wants water heater and repipe work across five towns. A fixed price list would make one of them overpay.",
          "So the price is set per project on a short call, after I know what you want the site to bring in. You get the exact scope, price and timeline in writing before any work starts, so the number never changes halfway through.",
          "I work on a pay-after-results deal: you don't pay for the build until the site starts bringing in new customer calls. We agree in writing what counts as a call before anything starts.",
        ],
      },
      {
        heading: "What pushes the price up or down",
        body: [],
        list: [
          "Number of pages: a home page plus a few service pages costs less than a site with a page for every job and every town you really serve.",
          "Copywriting: if I write every page for you, that's more work than polishing text you already have.",
          "Photos: real photos of you, your crew and your vans make the site. If you have them, great. If not, we plan how to get them.",
          "Forms and connections: quote forms, booking tools, call tracking and anything else the site has to talk to.",
          "SEO setup: page titles, schema markup, a sitemap in Google Search Console and a link to your Google Business Profile are part of every build, not an extra.",
        ],
      },
      {
        heading: "The real cost of an old or cheap website",
        body: [
          "The worst thing I see on plumber websites isn't a missing feature. It's owners who don't care about their site at all: they keep whatever was built years ago and leave it like that. A site like that ruins your brand. It makes a good plumbing company look cheap and unprofessional, and the homeowner calls the next plumber instead.",
          "So the question isn't only what a new website costs. It's what the old one is costing you in calls you never get.",
        ],
      },
      {
        heading: "How long a plumber website takes",
        body: [
          "The build takes me about 7 to 10 days from start to launch. What slows it down is almost always waiting on logins, photos or business details, so having those ready is the fastest way to launch.",
          "Launch is the start, not the finish. SEO work and growth take months. Plan for at least 2 to 3 months before you judge how the site is doing on Google, and be wary of anyone who promises page one by a set date.",
        ],
      },
      {
        heading: "Questions to ask before you pay anyone",
        body: ["These are the questions I'd ask if I were the plumber. Any honest web designer should answer them plainly."],
        list: [
          "How soon can results start coming in, and what will you measure? Calls and form leads matter more than visitors.",
          "What is the full price in writing, and what does it include? Ask about hosting, changes after launch and monthly fees.",
          "Can you show me proof of your work? Live sites you built, not just screenshots.",
          "Who owns the domain and the site? It should be you.",
          "What happens if something breaks after launch?",
        ],
      },
      {
        heading: "My one piece of advice: don't try to save on this",
        body: [
          "Your online presence is how most homeowners decide who to call now. It's often the difference between a business that grows and one that stays stuck making okay money for years without reaching the owner's goals. Pick someone who will build it properly, then keep it alive. Don't buy the cheapest site and forget about it.",
        ],
      },
    ],
  },
  {
    slug: "plumber-seo-keywords",
    service: { slug: "plumber-seo", label: "plumber SEO" },
    title: "Plumber SEO Keywords: The Searches That Turn Into Booked Jobs",
    metaTitle: "Plumber SEO Keywords That Bring Jobs",
    description: "The plumbing keywords homeowners actually search, with real US search volumes, which ones turn into jobs, and how to match each one to a page on your site.",
    published: "2026-12-14",
    readMinutes: 7,
    answer:
      "The best plumber SEO keywords are a job plus a place: 'water heater repair in [your town]', 'drain cleaning near me', 'emergency plumber [your town]'. They have buying intent, so the person searching needs a plumber today. Give each money-making job its own page, mention the towns you really serve, and keep your Google Business Profile services list matched to those same jobs. Broad words like 'plumbing' get searched a lot but rarely turn into a call.",
    sections: [
      {
        heading: "Where these numbers come from",
        body: [
          "Every number in this guide is the average monthly search volume across the whole United States, pulled from Google Ads data (through DataForSEO) in December 2026. Your town is a small slice of that. Treat the numbers as a guide to what people want most, not as how many calls you will get.",
          "Google also groups very close searches together, so 'plumber near me' and 'plumbers near me' both show about 1 million a month. That's one big bucket, not two million different people.",
        ],
      },
      {
        heading: "The keywords that bring in emergency calls",
        body: ["These searches come from someone with water on the floor. They call the first plumber they trust, so these are worth the most per click."],
        list: [
          "plumber near me / plumbers near me: about 1,000,000 a month (grouped).",
          "emergency plumber near me: about 165,000 a month. Advertisers pay around $79 a click for it on Google Ads.",
          "emergency plumber: about 90,500 a month.",
          "24 hour plumber: about 9,900 a month, at around $84 a click, one of the most expensive searches on this list.",
          "burst pipe repair: about 1,900 a month, much higher in a cold snap.",
        ],
      },
      {
        heading: "The keywords for your best-paying jobs",
        body: ["These are planned jobs with a big ticket. Each deserves its own page that explains the job, shows your work and has a clear way to call."],
        list: [
          "water heater repair: about 90,500 a month.",
          "water heater replacement: about 40,500 a month.",
          "water heater installation and tankless water heater installation: about 33,100 a month each.",
          "sewer line repair: about 22,200 a month. sewer line replacement: about 4,400.",
          "hydro jetting: about 14,800 a month. sewer camera inspection: about 8,100.",
          "leak detection: about 14,800 a month. slab leak repair: about 3,600.",
          "repipe: about 3,600 a month, but advertisers pay close to $90 a click, which tells you how much each job is worth.",
        ],
      },
      {
        heading: "The everyday jobs that keep the vans busy",
        list: [
          "drain cleaning near me: about 135,000 a month. drain cleaning: about 110,000.",
          "water softener installation: about 40,500 a month.",
          "garbage disposal installation, sump pump installation and toilet repair: about 14,800 a month each.",
          "backflow testing: about 12,100 a month. In many towns it's required every year, so it brings repeat customers.",
          "gas line repair: about 3,600 a month.",
        ],
        body: ["Smaller tickets, but steady, and a good first job often turns into a customer for life."],
      },
      {
        heading: "Questions homeowners type before they call",
        body: [
          "Some searches are questions, not jobs: 'clogged drain' (about 6,600 a month), 'low water pressure' (about 5,400), 'frozen pipes' (about 8,100), 'how much does a plumber cost' (about 1,600). These people are trying to work out whether they need you.",
          "A short, honest answer on your site, with a clear 'when to call a plumber' line at the end, can rank for these and turns some readers into calls. These answers are also what AI assistants like ChatGPT and Google's AI Overviews quote when someone asks them for help.",
        ],
      },
      {
        heading: "How to match keywords to pages",
        body: ["Google ranks pages, not websites. The simple rule: one main job per page, and one page per job."],
        list: [
          "Make a page for each money-making job: water heater repair, drain cleaning, sewer line repair, leak detection and so on. Put the job name in the page title, the main heading and the first sentence.",
          "Mention the towns you really serve on those pages, with real detail: the neighborhoods, the older homes, the problems you see there.",
          "Only build a separate town page if you can write something genuinely useful about that town. A page that just swaps the city name looks like spam to Google and helps nobody.",
          "Keep your Google Business Profile services list matched to the same jobs, and link each one to its page.",
          "Don't build two pages for the same keyword. They compete with each other and both rank worse.",
        ],
      },
      {
        heading: "Keywords that waste your time",
        list: [
          "Single words like 'plumbing' or 'plumber': huge numbers, but you can't tell what the person wants, and national brands own them.",
          "DIY searches like 'how to fix a running toilet': many of these people want to do it themselves. Answer the question if you like, but don't expect calls from it.",
          "Jobs you don't want: if you hate small toilet jobs, don't build your site around them.",
          "Towns you don't really serve: Google mostly shows local businesses close to the searcher, so pages for far-away cities rarely rank.",
        ],
        body: [],
      },
      {
        heading: "How to find your own keywords for free",
        body: [
          "Start with Google Search Console. It shows the exact searches your site already appears for and where you rank. Then type your main jobs into Google and look at the 'People also ask' box and the searches at the bottom of the page: that's what real homeowners type. Google's Keyword Planner (inside a Google Ads account) gives you volumes for your own area.",
          "Then write the pages. A keyword list on its own does nothing. The plumbers who win are the ones whose pages actually answer what each search wants.",
        ],
      },
    ],
  },
  {
    slug: "best-plumbing-websites",
    service: { slug: "plumber-website-design", label: "plumber website design" },
    title: "Best Plumbing Websites: 10 Real Examples and What Each One Gets Right",
    metaTitle: "Best Plumbing Websites: 10 Real Examples",
    description: "Ten real plumbing company websites we checked on a phone, what each one does well, and the simple patterns you can copy to get more calls from your own site.",
    published: "2026-12-21",
    readMinutes: 8,
    answer:
      "The best plumbing websites make three things obvious on the first phone screen: what the company fixes and where, how to call or book right now, and why a stranger should trust them (real reviews, real people, a licence). Looks matter less than that. Of the 11 plumber sites we checked on a phone in December 2026, 10 had a tap-to-call button on the first screen, and the strongest ones also showed their Google review count, a photo of the actual crew or owners, and a separate route for emergencies.",
    sections: [
      {
        heading: "How we picked and checked these sites",
        body: [
          "We opened each homepage on a phone-sized screen (390 pixels wide, the size of a normal iPhone) on 21 December 2026, because most people looking for a plumber are on their phone. For each one we noted what shows on the first screen before any scrolling: the phone number, the buttons, the headline, and any reviews or photos.",
          "These are real, working plumbing companies across the US, from one-town family shops to national franchises. We have no connection to any of them, and none of them are our clients. Sites change often, so what you see today may differ from what we saw.",
          "One site we tested sent us to a 'confirm you are human' check before showing anything. Many real customers would leave at that point, so we left it out. If you use a security service on your site, make sure it isn't blocking normal visitors.",
        ],
      },
      {
        heading: "1. Coast Plumbing, Heating & Air (Fountain Valley, CA)",
        body: [
          "The clearest emergency setup we found. The first screen has a 'Request Service' button for planned work and a separate red button with the phone number, plus a '24/7 Emergency Service Available Now' line. Just below sit five stars, '4.9 Stars' and a count of 670 Google reviews.",
          "What to copy: give planned jobs and emergencies two different buttons. Someone with a burst pipe should never have to fill in a form.",
        ],
      },
      {
        heading: "2. Choice Plumbing Orlando (Orlando, FL)",
        body: [
          "This homepage packs the most proof into the first screen of any site we checked: the year they started, 'licensed and local' in the headline, their state licence numbers, their Google rating and review count (4.7 stars from 1,761 reviews), and a sticky bar at the bottom with 'Call now' and 'Book now'. The page is also very long (over 6,000 words) and links to a page for each job.",
          "What to copy: a call-and-book bar that stays at the bottom of the phone screen while people scroll. What to watch: a first screen this full can feel crowded, so test it on a real phone.",
        ],
      },
      {
        heading: "3. Howze Plumbing (Keller, TX)",
        body: [
          "The first screen shows the two owners, each with their name on a tag, next to the 'Schedule now' button and the phone number. The page title says exactly what they are and where: 'Keller, TX Plumbers | Local, Same-Day Service'.",
          "What to copy: put real faces and real names near the call button. A plumber walks into someone's home, and people want to know who is coming.",
        ],
      },
      {
        heading: "4. A Better Plumber (Maryland)",
        body: [
          "Three ways to act before any scrolling: 'Book online', a tap-to-call number and 'Schedule now', with a 'Read our reviews' badge. Below that is a photo of the whole crew together. It also mentions financing, which matters for big jobs like water heaters and repipes.",
          "What to copy: if you offer financing, say so on the homepage. A big job feels very different when the customer knows they can spread the cost.",
        ],
      },
      {
        heading: "5. The Aussie Plumber (Phoenix, AZ)",
        body: [
          "A strong brand that is easy to remember: the whole team in uniform in front of a branded van, '5.0' stars with 1,191 reviews, 'Available 24 hours' and a big yellow call button. Even their pay-later offer is branded ('Aussie Up'), which gives the site a personality the plain ones don't have.",
          "What to copy: a clear personality makes you memorable. It works because the basics (reviews, phone, hours) are still right there.",
        ],
      },
      {
        heading: "6. Water Heater Pros (Sacramento, CA)",
        body: [
          "A specialist site, and it shows. The headline says 'Water heater repair and installation in Sacramento, CA', then 'Enjoy hot water tonight!', followed by a 'What's going on with your hot water?' picker with choices like 'No hot water' and 'Replace my water heater'. The opening hours and a current rebate offer sit in the top bar.",
          "What to copy: let people pick their problem instead of reading a menu. If one job makes most of your money, it's fine to lead with it.",
        ],
      },
      {
        heading: "7. Proven Plumbing & Air (North Austin, TX)",
        body: [
          "The headline is the customer's problem, not a slogan: 'Got a leak or HVAC issues?'. The call button with the number is the first thing on the page, and the site mentions over 3,100 Google reviews.",
          "What to copy: write your headline in the words a worried homeowner would use.",
        ],
      },
      {
        heading: "8. Dupps Plumbing (Indian Hill, OH area)",
        body: [
          "Above the logo it shows '4.8' stars with 400 ratings and reviews, and the menu lists real jobs (drain cleaning, camera inspection, hydro jetting, sewer line repair, water heaters), so people can go straight to the job they need. The first screen says 'Since 1987', 'Upfront pricing' and 'Non-commissioned plumbers'.",
          "One problem we saw: a large cookie banner covered much of the first phone screen, and we couldn't see the phone number until it was closed. If you need a cookie banner, keep it small on phones.",
        ],
      },
      {
        heading: "9. Benjamin Franklin Plumbing (national franchise)",
        body: [
          "A franchise site has a different job: send you to your local branch. The first screen is their famous promise ('Punctual plumbers!'), a ZIP code box, a 'Call us 24/7' button and 'Book now'. Further down, the page shows their Google review count.",
          "What to copy: one memorable promise you can actually keep. 'Punctual' is easy to understand and easy to check.",
        ],
      },
      {
        heading: "10. Roto-Rooter (national)",
        body: [
          "The headline leans on history ('The plumbing experts you've trusted for over 90 years'), with a large toll-free number, 'Call us now!', a location finder and Schedule and Call buttons in the header.",
          "What to copy: if you've been around a long time, say how long. Years in business is a simple trust signal a local shop can use too, without being a giant.",
        ],
      },
      {
        heading: "The patterns the best plumbing websites share",
        body: ["Put the ten side by side and the same few things keep showing up. None of them need a big budget."],
        list: [
          "A tap-to-call button on the first phone screen. 10 of the 11 sites we checked had one, so a site without it is behind.",
          "A second button for booking or requesting service, for people who don't want to call.",
          "The job and the town in the headline or page title, so both Google and the customer know they're in the right place.",
          "Proof up top: a star rating and a real review count, the years in business, a licence number.",
          "Real people: the owner or crew, not stock photos. Customers can usually tell, and stock photos make the site feel like a template.",
          "A clear emergency route, if you take emergency calls: '24/7' spelled out and a phone button.",
          "A page for each main job (water heaters, drains, sewer lines, leaks), linked from the menu.",
        ],
      },
      {
        heading: "Common mistakes we saw",
        list: [
          "Cookie banners or chat pop-ups covering the phone number on mobile.",
          "Security checks that block real visitors before the page loads.",
          "A phone icon with no number next to it. Many people want to see the number before they tap.",
          "Slogans in the headline instead of the job and the town.",
        ],
        body: [],
      },
      {
        heading: "How to check your own plumbing website in five minutes",
        body: [
          "Open your site on your phone, in a private window so you see what a new visitor sees. Without scrolling, can you see what you do, where you work, your phone number as a tappable button, and at least one reason to trust you? Tap the number: does it ring your phone? Then search your main job and town on Google and compare your first screen with the top three plumbers you see.",
          "If you want a second pair of eyes, our website audit goes through the same checks for your site, and you can see the plumbing sites we've built ourselves on our work page.",
        ],
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
