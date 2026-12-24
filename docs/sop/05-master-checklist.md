# Master client checklist (the one we tick, every client, every time)

Plumber King Agency. v1.1, 22 Dec 2026. Owner: Nick. Kept current by Claude.
This is the working tool. The "how" for each line lives in the file named after it
(`00` = `00-client-lifecycle.md`, `02a` = homepage CRO SOP, `04` = `04-seo-sop.md`). If a step changes, it changes
here AND in its detail file, in the same commit, and gets a changelog line at the bottom.

## How to use it (no exceptions)
1. **New client:** copy this file to the client's PRIVATE folder (existing client without one: copy it now, tick only what has proof):
   `/mnt/project-files/plumber-king-agency/clients/<client-slug>/checklist.md`. Never fill it in here (public repo).
2. **Every session on that client starts by opening that copy** and working the first unticked line. One line at a time,
   in order. A line can be skipped only with Nick's yes, written next to it as `SKIPPED (Nick yes, date): reason`.
3. **Tick = proof.** `[x] ID ... | proof: <link, file path, tool output or screenshot> | date`. No proof, no tick.
   "Done" from the builder's own word is not proof (law: never trust done, only verified).
4. **Gates (🔒)** are hard stops: the next phase does not start until the gate line is ticked.
5. **Waiting on someone:** write `WAITING: <who> / <what> / since <date>` on the line and work on the next line that does
   not depend on it. Never mark it done.
6. **Phase 6 runs after every phase**, not only at the end.

---

## Phase 1. Onboarding (data + sign-up)
- [ ] ON-01 Research the business: site, GBP rating + count (dated), reviews, licence lookup, socials, domain owner, services, towns, logo, real photos (`00` P1.1)
- [ ] ON-02 Competitor scan: 3 real page-1 competitors in the same town (OpenSEO SERP + local results, `pka-seo` competitor pages)
- [ ] ON-03 Red flags in one line each (not a plumber, no licence, bad reviews); Nick decides if the call happens
- [ ] ON-05 Pre-filled intake sheet (`templates/client-intake.md`), a source next to every fact (comes before ON-04: the design needs these facts)
- [ ] ON-04 Homepage concept in Figma BEFORE the call (desktop 1440 + mobile 390; never a sales call without a finished design). First do the homepage-only part of DS-01 (main keyword + town), DS-02 (brand audit, motif, direction) and DS-03 (references); the stops in skill `pka-client-site` stay; then pass the `02b` banned list, `02a` §8 and one independent review. Phase 2 extends this work, it does not restart it
- [ ] ON-06 The call, by the private one-call close script; outcome = signed or a clear no
- [ ] ON-07 Same day: real e-signature contract sent and signed (never "reply I agree"); it is sent only on Nick's OK. The names on it match the registered company names
- [ ] ON-08 Access requests sent: domain/registrar, hosting, Google account (GSC + GBP), socials. Write down when the domain and hosting expire and who renews them
- [ ] ON-09 Short after-call form with only what is still missing
- [ ] ON-10 Client folders opened: private facts + change log in project files, code in `clients/<slug>/`
- [ ] ON-11 Old-site baseline BEFORE anything changes: `pka-seo` audit + OpenSEO site audit of the current site, full URL list saved (needed for 301s in DV-12), GSC numbers if a property exists (`04` 4A.1)
- [ ] ON-12 🔒 GATE: signed + access list + intake sheet complete (each missing item has an owner + date)

## Phase 2. Design
- [ ] DS-01 Keyword + page map BEFORE design: service x town keywords, real questions, one page per real service/area (`04` 4A.2)
- [ ] DS-02 Brand audit + direction: owned objects, one owned motif, 3 directions, pick one (client's brand, never ours). Two early stops (skill `pka-client-site`): Nick sees the wireframe + component map (do DS-03 first for the map), then picks the direction. Keep both unless Nick drops them
- [ ] DS-03 Reference round done at the start (`02b` "Reference round": 21st.dev, Pinterest, Dribbble, Land-book, Awwwards, MotionSites; finds logged with links, unopened sites named), then 21st.dev references found for every section before drawing it
- [ ] DS-04 Homepage in Figma per `02a` (desktop 1440 + mobile 390), every rule in `02b-design-rules.md` (banned list checked)
- [ ] DS-05 Inner pages in Figma (desktop + mobile), no two sections with the same layout (allowed repeats: `02b` Method 2)
- [ ] DS-06 Every AI photo listed for Nick; real photos used wherever they exist
- [ ] DS-07 `02a` hard rules passed: real Google Maps screenshot, real dated Google rating, nothing covers a face, 3 content blocks on the design page (`02a` §13)
- [ ] DS-08 Looks different: at least 4 look elements changed vs the last design, design log + private font register updated (`02a` §6, §11)
- [ ] DS-09 `02a` §8 QA list ticked (desktop + mobile screenshots) and the "check before live" list written
- [ ] DS-10 Independent review (second agent or `jev-judge`), every finding fixed or answered
- [ ] DS-11 🔒 GATE: Nick approves the Figma in words

## Phase 3. Development (build, QA, launch)
- [ ] DV-00 Work on a copy: own branch or a duplicate theme/preview; never the client's live site or DNS/MX without the client's yes
- [ ] DV-01 Build from the approved Figma (Next.js or Astro static), GSAP + Lenis controlled motion, loader
- [ ] DV-02 SEO built in: unique title + meta, one H1, clean URLs, canonical, sitemap, robots, og:image, alt text (`04` 4A.3-4A.4)
- [ ] DV-03 Schema with real data only: Plumber/LocalBusiness (+ `sameAs`, `alternateName`), Service, FAQ, Breadcrumb, Article on guides (author bio, dates); validated (`04` 4A.5)
- [ ] DV-04 GEO built in: answer-first FAQ blocks (questions word for word), `llms.txt`, AI bots allowed
- [ ] DV-05 CRO built in: phone + form one tap away on every screen, real reviews, owner photo, trust badges, one main action per section
- [ ] DV-06 Footer credit "Website by Plumber King Agency" (branded, rel=nofollow), client told first
- [ ] DV-07 QA: build passes, browser check 1440 + 390, console clean, WCAG 2.2 AA, LCP under 2.5 s on mobile; `apple-website-checklist` run: 0 blocker, 0 major, or accepted by Nick
- [ ] DV-08 Audits on the preview: `pka-seo` audit + OpenSEO `run_site_audit` (settings in `04` 4A.1); every flag fixed or answered
- [ ] DV-09 Fact check: every claim on the site traced to the intake sheet; stand-ins labelled, no open blanks left
- [ ] DV-09b Other-language site: a native reviewer (or the owner) checked every page, title and meta (`04` rule 7)
- [ ] DV-10 Site code committed and pushed first (a preview with no code in the repo can be lost), then preview link to Nick (Vercel = preview only)
- [ ] DV-11 🔒 GATE: Nick says "yes upload" in words
- [ ] DV-12 Upload to Hostinger: back up the old files, upload, byte-check, delete the zip; test every form and phone link, 301s for every old URL from ON-11
- [ ] DV-13 Live check by script: status 200, schema valid, sitemap reachable, robots right (not our own word)

## Phase 4. SEO
### 4A. Setup (once, in this order; detail `04` 4A.1-4A.8)
- [ ] SEO-01 Launch baseline saved with a date: `pka-seo` + OpenSEO audits of the NEW live site, OpenSEO domain + backlinks for client and 3 competitors (old-site baseline = ON-11)
- [ ] SEO-02 Keyword map confirmed on the live SERP (intent, People Also Ask, AI Overview); priority score per page
- [ ] SEO-03 Technical pass: HTTPS, one host, real 404s, robots, sitemap, canonicals, hreflang if 2 languages, rendering, speed
- [ ] SEO-04 On-page pass on every page: title, meta, H1, question H2s answered first, information gain, alt, 3+ internal links in
- [ ] SEO-05 Schema validated on every page type (Schema.org validator, 0 errors; Rich Results Test where supported)
- [ ] SEO-06 Google Search Console verified (domain property only if the client OKs the DNS TXT record, else URL-prefix with an HTML file), sitemap submitted, top pages inspected + indexing requested
- [ ] SEO-07 Bing Webmaster Tools (import from GSC) + sitemap + URL submit
- [ ] SEO-08 IndexNow key file + all URLs submitted; Brave submit
- [ ] SEO-09 Google Business Profile created/claimed, verified, categories, services, areas, hours, real photos, booking link; client keeps primary ownership
- [ ] SEO-10 GA4 with calls/forms/bookings as key events, linked to GSC
- [ ] SEO-11 Socials + phone numbers linked both ways (footer, schema `sameAs`, each profile links back)
- [ ] SEO-12 Citation sheet opened (`templates/citation-sheet.md`), master NAP copied from GBP; before EVERY listing, search for an old or duplicate one and claim/fix it instead of making a second
- [ ] SEO-13 Citations Tier 1 live (Bing Places, Apple Business, Facebook, Yelp, Nextdoor, BBB) (`04` 4A.7)
- [ ] SEO-14 Citations Tier 2 live (Angi, Thumbtack, Porch, Houzz; Canada: HomeStars, TrustedPros, yellowpages.ca)
- [ ] SEO-15 Citations Tier 3 live (Data Axle, Foursquare, TransUnion Digital Business Profile)
- [ ] SEO-16 Competitor backlink gap listed (OpenSEO), honest targets picked
- [ ] SEO-17 Every live change in the client change log with before value + rollback
- [ ] SEO-18 🔒 GATE: SEO-01 to SEO-17 ticked with proof, NAP identical everywhere

### 4B. Maintenance (repeat every week until the client stops; copy this block per week)
Week of: ____
- [ ] SEO-W1 Measure: GSC + Bing + GBP, 7 days vs previous 7 vs baseline, 3 lines (what moved, why, next); Manual actions + Security issues = none
- [ ] SEO-W2 Find the work: long questions, striking distance (5-20), 0-click impressions, queries with no page, not-indexed pages
- [ ] SEO-W3 Ship one useful thing (article answering a real question, deeper service page, or tool); client/Nick yes before upload
- [ ] SEO-W4 Submit every new/changed URL: GSC, Bing, IndexNow
- [ ] SEO-W5 One off-page action: next Tier 4 citation, a partner link, a GBP post, review requests (same ask to every customer)
- [ ] SEO-W6 Change log + client memory updated; reflection line (Phase 6)

Every month: [ ] SEO-M1 plain-words report to the client · [ ] SEO-M2 `pka-seo` + OpenSEO audits re-run, fixes done ·
[ ] SEO-M3 AI visibility check (top 5 questions in ChatGPT/Perplexity/AI Mode by hand; paid OpenSEO checks only with Nick's yes) · [ ] SEO-M4 GBP re-check (photos, posts, Q&A if shown, reviews answered)
Every quarter: [ ] SEO-Q1 refresh top 5 pages · [ ] SEO-Q2 prune/merge dead pages · [ ] SEO-Q3 redo backlink gap · [ ] SEO-Q4 re-check the citation order

## Phase 5. Handoff (results proof, referral, clean handover)
- [ ] HO-01 Trigger reached: first real result (calls, ranking win, client thanks) or end of engagement
- [ ] HO-02 Handover pack to the client: every login and listing they own (from the citation sheet), where the site is hosted, how to reach us
- [ ] HO-03 Ownership check: client is primary owner of domain, GBP, GSC, GA4, socials; we are only manager/collaborator
- [ ] HO-04 🔒 Nick approves the asks below before anything is sent
- [ ] HO-05 Video testimonial asked (3 questions: before, what changed, would you recommend); Nick decides content and posting
- [ ] HO-06 Referral asked, same words every time: "who else do you know who runs a plumbing company?"
- [ ] HO-07 Agency review asked (Clutch and Google)
- [ ] HO-08 Case study for `/work/` only with the client's OK, numbers from GSC/GBP screenshots, labelled live/built/concept

## Phase 6. Reflect + review (after EVERY phase, and at the very end)
- [ ] RF-01 Reflection filled (`templates/reflection.md`): what worked, what broke, what Nick praised or called lazy, what was slow
- [ ] RF-01b Every praise or "lazy" from Nick added to `02b-design-rules.md` as a rule (same day), client detail in private memory
- [ ] RF-02 Each lesson turned into a change in this checklist + its detail SOP, same day, with a `knowledge-intake.md` log row
- [ ] RF-03 Any lesson that needs Nick's decision asked as one yes/no
- [ ] RF-04 New tools from Nick since the last phase checked in `tool-routing.md` and used in the next phase
- [ ] RF-05 End of client: final review of the whole checklist (which steps were skipped or late, and why)

---

## Changelog
- v1.2, 24 Dec 2026: DS-03 starts with the reference round on a fixed list of sites. IDs unchanged.
- v1.1, 22 Dec 2026: intake before the concept design (ON-05 before ON-04), early design stops named, checks that can really be run (DV-07, DV-08, SEO-05). IDs unchanged, so existing copies stay valid.
- v1.0, 19 Dec 2026: first version, then `02b` design rules + RF-01b, and a second-opinion review added ON-11 (old-site baseline), DS-07..09 (02a hard rules + QA), DV-00 (copy first), DV-09b (native review), duplicate-listing check, DNS rule. Nick asked for the whole SOP as one checklist by phase, ticked one by one, the same every time.
