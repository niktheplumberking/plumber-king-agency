# SEO SOP: setup + maintenance (Phase 4 of the client lifecycle: 4A setup, 4B maintenance)

Plumber King Agency. v1.4, 24 Dec 2026. Owner: Nick. Kept current by Claude.
Parent: `00-client-lifecycle.md`. This file wins on SEO detail. Spoken version: `seo-game-plan.md`.
Built from what we actually ran on plumberkingagency.com (Nov-Dec 2026) and a Saudi Arabic/English client (Dec 2026).
Public repo: process only. Client numbers, logins and prices stay in private project files.

## The rules that never change
1. **Facts only.** Every claim, number, credential and quote comes from the client's intake sheet or a public source
   we can link. Never invent reviews, team members, results or statistics. Label every report line fact / inferring / don't know.
2. **Useful pages, not many pages.** One page per real service, real area and real question. No one-page-per-keyword,
   no city pages without local proof, no AI bulk content. Google punishes scaled thin content, not AI writing.
   **Penalty safety (Nick, 24 Dec 2026, every client: no domain may ever get banned or flagged):**
   - At most 1-2 new articles a week per site, never a batch on one day. Improve existing pages before adding new ones.
   - Every article has something only the client has (a real case, their numbers, their experience).
   - A real expert's name is on it, and that person reads it before it goes live.
   - Never copy or scrape another site's text. No near-copy pages per keyword or city.
   - Check Search Console > Manual actions and Security issues in every weekly round. Anything there = stop publishing, tell Nick the same day.
3. **Client's live site changes need a yes.** Prepare everything, then upload only after an explicit "yes upload"
   (from Nick for our sites, from the owner for theirs). Theme/template edits happen in a copy first, owner approves, then publish.
4. **Log every live change** in the client change log: date, what, before value, how to roll back, proof (tool output or screenshot).
5. **Never promise rankings or dates.** Promise the work and the reporting.
6. **Best tool for each job** (`tool-routing.md`): `pka-seo` (claude-seo toolkit) for audits, OpenSEO for real search data, GSC + Bing for
   first-party data, Chrome for anything with a screen. Never a "basic" free checker when a better tool is connected.
7. **Second opinion before anything public** in a language we don't speak natively: a native reviewer (or the owner) checks
   every page, title and meta.

---

## PHASE 4A: SEO setup (once, fully, in this order)

### 4A.1 Baseline (before touching anything: done in Phase 1 as checklist ON-11 on the OLD site, repeated after launch as SEO-01)
- [ ] `pka-seo` full audit of the current site (or the preview): score + issue list saved as `audit-<date>`.
- [ ] Second audit with a different tool: OpenSEO `run_site_audit` with `runLighthouse: true` and `maxPages` above the site's page count (Lighthouse only samples up to 10 pages; check the other key page types in PageSpeed)
      (defaults: no Lighthouse, 50 pages). Record pages crawled vs pages in the sitemap. Fix anything either tool flags;
      where they disagree, check the page by hand.
- [ ] Search Console numbers if a property exists: clicks, impressions, position, indexed pages (16 months).
- [ ] OpenSEO: domain overview + backlinks overview for the client and 3 real competitors (those on page 1 for the main keyword).
- [ ] Save the baseline with a date. Every later report compares to it.

### 4A.2 Keyword + page map
- [ ] OpenSEO `research_keywords` on 3-5 seeds per service, in the client's market AND language (Arabic market = Arabic seeds;
      some markets have no English data, so use a nearby English market only as a proxy and say so).
- [ ] Check intent on the live SERP (`get_serp_results`): who ranks, People Also Ask questions, AI Overview present?
      Drop keywords whose page 1 wants something the client doesn't sell.
- [ ] Check the "how much does [service] cost" searches in the market: one honest guide per real service, when the client agrees to talk
      about cost (Nick's reel, 25 Dec 2026). Never a copy per city.
- [ ] Map: one primary keyword + its questions per page. No two pages chase the same keyword (cannibalisation).
- [ ] Priority score = searches x fit x (100 - difficulty). Low difficulty + strong fit first.

### 4A.3 Technical
- [ ] HTTPS, one canonical host (www or not, 301 the other), real 404s, no soft 404s.
- [ ] robots.txt allows Google, Bing and AI crawlers (search: OAI-SearchBot, Claude-SearchBot, PerplexityBot; training: GPTBot, ClaudeBot, Google-Extended) unless the client says no.
- [ ] XML sitemap with only indexable 200 URLs; split by type on big sites.
- [ ] Canonicals correct; language versions with hreflang (e.g. ar/en) and both directions.
- [ ] JavaScript-only sites: confirm the HTML has the content (curl it). If not, fix server rendering first; nothing else matters until then.
- [ ] Speed: LCP under 2.5 s on mobile (PageSpeed), images compressed, no layout jumps.
- [ ] `llms.txt` with the key pages.

### 4A.4 On-page (every page)
- [ ] Unique title (under ~60 characters, keyword first, brand last) and meta description (a reason to click, under ~155).
- [ ] One H1. H2s = the real questions people type, word for word. Answer each in the first 2 sentences under it (AI engines quote this).
- [ ] Information gain: one thing page 1 lacks (a real number, a local rule, the owner's own experience). Interview the client for it.
- [ ] Image alt text, descriptive URLs, author/owner name with a real bio on guides.
- [ ] Internal links: every service page links to its guides, every guide links to the service it supports,
      every new page gets at least 3 internal links IN. Orphan pages don't get crawled.

### 4A.5 Schema (real data only, validated)
- [ ] Organization/LocalBusiness (or the right subtype, e.g. Plumber): name, logo, address, phone, hours, `sameAs` for every profile,
      `alternateName` for the spellings people actually type.
- [ ] Service pages: Service. Things with a price and a buy button: Product with price, image, description
      (check the platform's theme doesn't output the wrong type). No AggregateRating or Review markup about the client on the client's own site
      (Google shows no stars for a business rating itself, and says not to copy ratings from other sites); show the real rating as visible text with a link to the source.
- [ ] FAQPage on real FAQ blocks, BreadcrumbList with item names, Article on guides (author, date, dateModified).
- [ ] Validate every page type with the Schema.org validator (0 errors), plus Google's Rich Results Test for the types it supports.
      FAQPage stays for machines to read; it no longer gives a Google rich result, so never promise one. Then watch Search Console's rich result reports.

### 4A.6 Accounts and listings
- [ ] Google Search Console: domain property (needs a DNS TXT record: only with the client's OK) or URL-prefix property (HTML file). Submit sitemap.
      Inspect and "request indexing" for the top pages (about 10 a day).
- [ ] Bing Webmaster Tools (import from GSC), submit sitemap + URLs (100/day). ChatGPT search uses Bing.
- [ ] IndexNow key file + submit all URLs. Brave submit-url form (Claude cites Brave results).
- [ ] Google Business Profile: create or claim, verify (video verification is common now), primary category, services, areas,
      hours, real photos, booking link. The client keeps primary ownership; we stay manager.
- [ ] GA4 with calls/forms/bookings as key events, linked to GSC.
- [ ] NAP identical everywhere: site, GBP, every listing, schema.
- [ ] Socials and phone numbers linked both ways (site footer + schema `sameAs`, each profile links to the site).

### 4A.7 Off-page (first backlinks)
Citations = listings that show the business name, address and phone (NAP). Do them in this exact order, every client.
Before each one: search the site for an old or duplicate listing of the client first; claim and fix it, never create a second one.
Log every listing in the client's citation sheet (`templates/citation-sheet.md`: site, URL, login owner, date, NAP checked = yes). The client owns the logins.

If a site does not accept businesses in the client's country, write `N/A (not offered in <country>)` + proof on that site's row in the citation sheet. Show Nick all N/A rows in one yes/no before SEO-18; the checklist line is ticked when every other site on it is live.

**Tier 1: maps and the big platforms (setup week, all of them)**
1. Google Business Profile (done in 4A.6, the master copy every other listing must match)
2. Bing Places (import from GBP)
3. Apple Business, formerly Apple Business Connect (Apple Maps, Siri)
4. Facebook business page
5. Yelp for Business
6. Nextdoor business page
7. BBB (Better Business Bureau): free listing; accreditation costs money, client decides

**Tier 2: home-service sites (setup week; free profile, never buy leads unless the client asks)**
8. Angi (includes the HomeAdvisor network)
9. Thumbtack
10. Porch
11. Houzz
12. Canada only: HomeStars, TrustedPros, Yellow Pages Canada (yellowpages.ca)

**Tier 3: data aggregators (feed hundreds of smaller sites, so fewer manual listings)**
13. Data Axle (US + Canada)
14. Foursquare (feeds many apps and maps)
15. TransUnion Digital Business Profile (formerly Neustar Localeze, US only)

**Tier 4: trust and local (one per week in the 4B weekly loop, after Tiers 1-3)**
16. Trade association the client already belongs to (e.g. PHCC, state plumbing associations); never pay for one without the client's yes
17. Local chamber of commerce (usually paid membership, client decides)
18. Licence/registry pages that list the business (state licence board lookups); link only if they allow it
19. The client's suppliers, manufacturers (certified installer pages) and partners
20. Yellow Pages US, Manta, Hotfrog: last, only after items 1-19 (low value)

Gate: Tiers 1-3 live with identical NAP before 4A closes. Tier 4 runs one item per week in 4B.
Vendor rankings of these sites disagree; the order above is ours (maps first, then sites that rank for "plumber near me",
then aggregators). Re-check it every quarter (step "Every quarter") and log changes in the changelog.
- [ ] Competitor backlink gap (OpenSEO `get_backlinks_profile` on 3 competitors): list links they have that we can get honestly.
- [ ] Our footer credit on client sites: branded anchor "Website by Plumber King Agency", rel=nofollow, client told first.
- [ ] Never: paid link packages, PBNs, spam profile lists, fake research uploads.

### 4A.8 Our own agency listings (plumberkingagency.com only, not for clients)
These are directories for agencies, so they belong to our own SEO, not a plumber's. Same rule: one profile each, same NAP, log it.
1. Google Business Profile (agency) + Bing Places
2. Clutch (ask every finished client for a Clutch review in Phase 5 Handoff)
3. DesignRush
4. GoodFirms (apply as the registered LLC, not as a freelancer; they reject freelancer-looking profiles). Parked 11 Dec 2026, see private notes
5. Crunchbase (company profile + logo)
6. LinkedIn company page + founder profile linked both ways
7. Facebook page, Instagram, TikTok, YouTube: each links to the site, all listed in schema `sameAs`
8. Brave + Bing + IndexNow submits for every new page (same as 4A.6)
Next to add (one per week, in the agency's own weekly round): Sortlist, Upcity, The Manifest, Agency Spotter, Expertise.com
(check each one's current rules before applying; some are paid or invite-only).

**4A gate:** every box ticked with proof in the change log. Then the client enters the maintenance loop.

---

## PHASE 4B: maintenance (weekly loop, monthly report, until the client stops paying)

### Every week (same day, ~2 hours of agent work)
1. **Measure** (GSC + Bing + GBP): last 7 days vs previous 7 and vs baseline. Clicks, impressions, position, top new queries,
   indexed count, Manual actions + Security issues (must say no issues). Write 3 lines: what moved, why (inferring), what's next.
2. **Find the work in the data:**
   - Long questions: queries of 6+ words with impressions and CTR under 1% (GSC regex `^(\S+\s){5,}\S+$`).
   - Striking distance: pages at position 5-20 with 50+ impressions (OpenSEO `get_search_opportunities`).
   - Impressions with 0 clicks: rewrite title/description.
   - Queries with impressions but no matching page: candidate for the weekly article.
   - Pages "discovered/crawled, not indexed": add internal links, then request indexing.
3. **Ship one useful thing:** one article/guide answering a real audience question (from step 2 or People Also Ask), or a
   deeper service page, or a calculator/tool. Information gain + owner detail + internal links + schema. Review, then upload after yes.
4. **Submit** every new or changed URL: GSC request indexing, Bing, IndexNow.
5. **One off-page action:** a citation, a partner link, a GBP post, review requests (ask every customer the same way, never
   only happy ones; that breaks Google's review rules).
6. **Update the change log** and the client's memory file.

### Every month
- Plain-words report to the client: what we did, what moved (numbers vs baseline), what's next. No jargon, no promises.
- Re-run the `pka-seo` audit and OpenSEO `run_site_audit`; fix new issues.
- AI visibility check: ask ChatGPT/Perplexity/Google AI Mode the client's top 5 questions; note who is cited and which pages they pulled
  (the pages they pull are the targets for links and mentions).
- Re-check GBP: photos, posts, Q&A if Google still shows it, reviews answered.

### Every quarter
- Refresh the top 5 pages (new facts, dateModified), prune or merge pages with no impressions after 6 months.
- Redo the competitor backlink gap.
- Re-check the citation order in 4A.7 against current sources; log any change below.

---

## PHASE 6 link: reflection (after every loop)
After each weekly round, answer in the client log: what worked, what didn't, one thing to change in THIS SOP.
If a change is proven on one client, edit this file (bump the version, one line in the changelog below) and apply it to every client.

## Changelog
- v1.0, 19 Dec 2026: first version, from plumberkingagency.com weekly rounds (Nov-Dec) and the Saudi client build (Dec).
- v1.1, 19 Dec 2026: 3.7 now a fixed, ordered citation list (Tiers 1-4, US + Canada); new 3.8 for our own agency listings (Clutch, DesignRush, GoodFirms, Crunchbase...). Nick asked for exactly the same steps every time. OpenSEO site audit added as second audit (3.1 + monthly).
- v1.2, 19 Dec 2026: renumbered to the new lifecycle (Phase 4 = SEO; setup = 4A.1-4A.8, maintenance = 4B). Steps unchanged. Tick list: `05-master-checklist.md`.
- v1.3, 22 Dec 2026: settings so the second audit crawls every page, search crawlers named, schema validation that can actually pass, no self-serving rating markup, N/A rows on the citation sheet.
- v1.4, 24 Dec 2026: rule 2 gets the penalty safety limits (pace, owner input, expert reads first, weekly manual-actions check).
