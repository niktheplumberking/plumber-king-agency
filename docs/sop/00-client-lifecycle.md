# The Client Lifecycle SOP (one loop, every client, every time)

Plumber King Agency (a Bennett & Co LLC company). v2.1, 22 Dec 2026. Owner: Nick. Kept current by Claude (see `knowledge-intake.md`).

**The law:** every client goes through the same 6 phases, in the same order, with the same gates.
**The working tool is `05-master-checklist.md`:** copy it per client and tick it line by line with proof. This file explains the how.
No phase is skipped, no phase is "done" until its done-check passed, and every phase uses the newest
tools listed in `tool-routing.md`. If a phase changes, it changes here first, then on the next client.

This repo is public: no prices, no client private facts, no logins here. Client facts live in the
private project memory and project files.

```
1 ONBOARDING -> 2 DESIGN -> 3 DEVELOPMENT -> 4 SEO (4A setup, 4B weekly loop) -> 5 HANDOFF -> 6 REFLECT + REVIEW
 (gate: signed)  (gate: Nick   (gate: "yes upload",  (gate: setup 100%; loop runs      (gate: Nick     (after every
                  OKs Figma)    live check passed)    until the client stops)           OKs the asks)   phase)
```

---

## Phase 1. Onboarding (data collection + sign-up)

**Goal:** know everything about the business before designing, and ask the client each thing only once.

**Steps**
1. **Research before any call** (Claude): website, Google Business Profile (rating + count, dated), reviews, licence
   lookup, socials, domain owner/registrar, services and towns, logo, real photos, competitors in the same town
   (`OpenSEO` SERP + local results, `pka-seo` competitor pages). Red flags in one line each (not a plumber, no licence,
   bad reviews). Nick decides if the call happens.
2. **Pre-filled must-have sheet** (`templates/client-intake.md`): everything research found, so the design uses real facts and
   on the call the client only confirms or corrects.
3. **Design before the call:** a homepage concept in Figma so the call is "yes, start" not "let me think".
   (Rule: never a sales call without a finished design.) What it must pass: checklist ON-04.
4. **The call** follows the one-call close script (private copy in project files, `plumber-king-agency/sop/one-call-close-sop.md`).
   Outcome is either signed + must-haves collected, or a clear no.
5. **After the call, same day:** real e-signature contract (never "reply I agree"; sent only on Nick's OK, registered
   company names on it), access requests sent (domain/registrar, hosting, Google account for GSC/GBP, socials; note expiry dates), one short after-call form with only what is missing.
6. **Open the client file:** `clients/<client-slug>/` in this repo for code; facts + change log in project files
   `plumber-king-agency/clients/<client-slug>/` (private).

**Gate:** signed agreement + access list + intake sheet filled. Missing item = named owner + date, never "later".

**Done-check:** intake sheet has a source next to every fact; nothing invented.

---

## Phase 2. Design

**Goal:** a design that looks like nothing else in the client's town and is planned to rank and convert.

**Steps**
1. **Keyword + page map first** (before design): main service x town keywords, the questions people ask
   (People Also Ask, `OpenSEO` keyword research, `/last30days` for real wording), one page per real service and
   real service area. No thin city pages without local proof (doorway risk).
2. **Reference round, then brand audit + direction** (round: `02b` "Reference round"; then `pka-site-craft` skill method): owned objects, one owned motif, 3 directions, pick one. Two early
   stops (from `pka-client-site`): Nick sees the wireframe + component map, then picks the direction.
   Client's own brand, never ours.
3. **Design in Figma, section by section**: 21st.dev references first for every section, Nick's design rules
   (see "Design rules" below), homepage per `02a-homepage-cro-sop.md`, desktop 1440 + mobile 390.
4. **Independent review** (a second agent or `jev-judge`), fix, then **Nick approves the Figma**. Never build before that.

**Gate:** Nick approves the Figma in words.

---

## Phase 3. Development (SEO, CRO, GEO built in from the first commit)

**Goal:** the approved design, built to book calls, rank and be quoted by AI.

**Steps**
1. **Build**: Next.js or Astro static export, GSAP + Lenis motion (controlled, ease-in-out, no pops), loader,
   real photos (AI photos only where Nick approved each one).
2. **Built-in SEO/GEO from the first commit**: unique title + meta per page, one H1, clean URLs, LocalBusiness/Plumber +
   Service + FAQ + Breadcrumb schema with real data only, sitemap, robots, canonical, og:image, alt text,
   answer-first FAQ blocks (questions word for word), `llms.txt`, AI bots allowed, fast pages (LCP under 2.5 s).
3. **Built-in CRO**: phone + form one tap away on every screen, real reviews on the page, owner photo, trust badges,
   one primary action per section.
4. **Footer credit** "Website by Plumber King Agency" (branded anchor, rel=nofollow), told to the client first.
5. **QA**: build passes, browser check desktop + mobile, console clean, accessibility (WCAG 2.2 AA), `apple-website-checklist`, `pka-seo` audit + OpenSEO
   site audit on the preview, every fact traced to the intake sheet.
6. **Launch**: code committed and pushed first, old files backed up; only after Nick says "yes upload" in words. Live hosting = Hostinger, Vercel = previews only.
    After upload: byte-check files, test forms, 301s from old URLs.

**Gate:** QA passed, then explicit "yes upload".

**Done-check:** live URL checked by script (status 200, schema valid, sitemap reachable), not by our own word.

---

## Phase 4. SEO

### 4A. Setup (finish everything once, properly)

**Goal:** every account, listing and signal Google and AI engines need, connected and verified.

Detail and order: **`04-seo-sop.md`** (written by the SEO thread; that file wins on SEO detail).
Minimum checklist, all must be ticked:
- Google Search Console (domain property) verified, sitemap submitted, key pages inspected.
- Bing Webmaster Tools (imported from GSC) + IndexNow key file + submit (ChatGPT search uses Bing).
- Brave search submit.
- Google Business Profile created or claimed, verified, categories, services, areas, hours, real photos, owner
  keeps primary ownership.
- Analytics (GA4) with call/form click events as key events, linked to GSC.
- Schema validated on every page type; NAP (name, address, phone) identical on site, GBP and every listing.
- All socials + phone numbers linked both ways (site sameAs, profiles link back).
- Technical, on-page and off-page pass: titles/meta, internal links, image alt, speed, legit citations and directories,
  first backlinks (no paid link schemes, no spam profiles).
- Baseline numbers saved with a date (GSC clicks, impressions, position, indexed pages, GBP views).

**Gate:** checklist 100% ticked with proof (screenshot or tool output) in the client change log.

---

### 4B. Maintenance (the weekly loop, until the client stops)

**Goal:** climb steadily, measured every week, never spam.

Detail: **`04-seo-sop.md`**. The loop, every week:
1. **Measure**: GSC (clicks, impressions, position, new queries), GBP, Bing; compare with last week and baseline.
2. **Pick the work from data**: long questions people already search (6+ word queries, CTR under 1%), pages at
   position 5-20 with 50+ impressions, queries with impressions but no page (exact rules: `04-seo-sop.md` 4B).
3. **Ship one useful thing**: one article/guide a week answering real audience questions (information gain: add what
   ranking pages miss, with a real detail from the client), or a deeper service page. Quality over volume.
4. **Off-page**: one legit backlink or citation action, review requests (ask every customer the same way, never only
   happy ones), GBP post.
5. **Report** to the client in plain words once a month (what we did, what moved, what is next). Never promise rankings.

**Gate:** each upload still needs the client's/Nick's yes when it changes their live site.

---

## Phase 5. Handoff: clean handover, proof, referral

**Goal:** the client owns everything, and a result turns into proof and the next client.

1. **Trigger**: first real result (calls booked, ranking win, client says thanks) or the end of the engagement.
   **Handover pack**: every login and listing the client owns, hosting, how to reach us; client is primary owner of
   domain, GBP, GSC, GA4 and socials, we are only manager.
2. **Ask for a video testimonial** (script of 3 questions: before, what changed, would you recommend). Nick alone decides
   the content and whether it is posted.
3. **Ask for a referral**: "who else do you know who runs a plumbing company?" Same words every time.
4. **Reviews**: Clutch / Google review for the agency.
5. **Case study**: add to `/work/` only with the client's OK, numbers from GSC/GBP screenshots, labelled honestly
   (live / built / concept).

**Gate:** Nick approves each ask before it is sent.

---

## Phase 6. Reflect + review (after every phase, and at the end of every client)

**Goal:** the next client is always better than the last one.

1. Fill `templates/reflection.md`: what worked, what broke, what Nick praised or called lazy, what took too long.
2. Turn each lesson into a change in **this SOP set** the same day (rule, check, or tool) and log it in
   `knowledge-intake.md`.
3. If a lesson needs Nick's decision, ask one yes/no.

---

## Rules that apply in every phase

- **Facts only**: no invented reviews, numbers, badges or quotes. Unknown = leave the claim out and put the question on the open-questions list; a stand-in photo or text is labelled as one.
- **Label every claim** to Nick: fact / inferring / don't know. Nothing is "done" without an independent check.
- **Client systems**: work on a copy first (duplicate theme, branch, preview), the client approves, then publish.
  Never touch DNS/MX records unless the client asks or OKs it (e.g. a GSC TXT record; else use the HTML-file method).
- **Money and launch** always need a human yes. Ask one yes/no, then do the rest.
- **Newest tools**: before each phase, read `tool-routing.md`. If a better tool was added, use it.

## Design rules
Full list (praised, banned, method, motion): **`02b-design-rules.md`**. Read it before every design; add to it after every review.
