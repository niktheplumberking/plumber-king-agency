# SEO SOP: setup + maintenance (Phases 3 and 4 of the client lifecycle)

Plumber King Agency. v1.0, 19 Dec 2026. Owner: Nick. Kept current by Claude.
Parent: `00-client-lifecycle.md`. This file wins on SEO detail. Spoken version: `seo-game-plan.md`.
Built from what we actually ran on plumberkingagency.com (Nov-Dec 2026) and a Saudi Arabic/English client (Dec 2026).
Public repo: process only. Client numbers, logins and prices stay in private project files.

## The rules that never change
1. **Facts only.** Every claim, number, credential and quote comes from the client's intake sheet or a public source
   we can link. Never invent reviews, team members, results or statistics. Label every report line fact / inferring / don't know.
2. **Useful pages, not many pages.** One page per real service, real area and real question. No one-page-per-keyword,
   no city pages without local proof, no AI bulk content. Google punishes scaled thin content, not AI writing.
3. **Client's live site changes need a yes.** Prepare everything, then upload only after an explicit "yes upload"
   (from Nick for our sites, from the owner for theirs). Theme/template edits happen in a copy first, owner approves, then publish.
4. **Log every live change** in the client change log: date, what, before value, how to roll back, proof (tool output or screenshot).
5. **Never promise rankings or dates.** Promise the work and the reporting.
6. **Best tool for each job** (`tool-routing.md`): claude-seo for audits, OpenSEO for real search data, GSC + Bing for
   first-party data, Chrome for anything with a screen. Never a "basic" free checker when a better tool is connected.
7. **Second opinion before anything public** in a language we don't speak natively: a native reviewer (or the owner) checks
   every page, title and meta.

---

## PHASE 3: SEO setup (once, fully, in this order)

### 3.1 Baseline (before touching anything)
- [ ] `claude-seo` full audit of the current site (or the preview): score + issue list saved as `audit-<date>`.
- [ ] Search Console numbers if a property exists: clicks, impressions, position, indexed pages (16 months).
- [ ] OpenSEO: domain overview + backlinks overview for the client and 3 real competitors (those on page 1 for the main keyword).
- [ ] Save the baseline with a date. Every later report compares to it.

### 3.2 Keyword + page map
- [ ] OpenSEO `research_keywords` on 3-5 seeds per service, in the client's market AND language (Arabic market = Arabic seeds;
      some markets have no English data, so use a nearby English market only as a proxy and say so).
- [ ] Check intent on the live SERP (`get_serp_results`): who ranks, People Also Ask questions, AI Overview present?
      Drop keywords whose page 1 wants something the client doesn't sell.
- [ ] Map: one primary keyword + its questions per page. No two pages chase the same keyword (cannibalisation).
- [ ] Priority score = searches x fit x (100 - difficulty). Low difficulty + strong fit first.

### 3.3 Technical
- [ ] HTTPS, one canonical host (www or not, 301 the other), real 404s, no soft 404s.
- [ ] robots.txt allows Google, Bing and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) unless the client says no.
- [ ] XML sitemap with only indexable 200 URLs; split by type on big sites.
- [ ] Canonicals correct; language versions with hreflang (e.g. ar/en) and both directions.
- [ ] JavaScript-only sites: confirm the HTML has the content (curl it). If not, fix server rendering first; nothing else matters until then.
- [ ] Speed: LCP under 2.5 s on mobile (PageSpeed), images compressed, no layout jumps.
- [ ] `llms.txt` with the key pages.

### 3.4 On-page (every page)
- [ ] Unique title (under ~60 characters, keyword first, brand last) and meta description (a reason to click, under ~155).
- [ ] One H1. H2s = the real questions people type, word for word. Answer each in the first 2 sentences under it (AI engines quote this).
- [ ] Information gain: one thing page 1 lacks (a real number, a local rule, the owner's own experience). Interview the client for it.
- [ ] Image alt text, descriptive URLs, author/owner name with a real bio on guides.
- [ ] Internal links: every service page links to its guides, every guide links to the service it supports,
      every new page gets at least 3 internal links IN. Orphan pages don't get crawled.

### 3.5 Schema (real data only, validated)
- [ ] Organization/LocalBusiness (or the right subtype, e.g. Plumber): name, logo, address, phone, hours, `sameAs` for every profile,
      `alternateName` for the spellings people actually type.
- [ ] Service pages: Service. Things with a price and a buy button: Product with price, image, description
      (check the platform's theme doesn't output the wrong type). Reviews/ratings only if real and on the page.
- [ ] FAQPage on real FAQ blocks, BreadcrumbList with item names, Article on guides (author, date, dateModified).
- [ ] Validate with Google's Rich Results Test; then watch Search Console's rich result reports.

### 3.6 Accounts and listings
- [ ] Google Search Console: domain property (needs a DNS TXT record) or URL-prefix property (HTML file). Submit sitemap.
      Inspect and "request indexing" for the top pages (about 10 a day).
- [ ] Bing Webmaster Tools (import from GSC), submit sitemap + URLs (100/day). ChatGPT search uses Bing.
- [ ] IndexNow key file + submit all URLs. Brave submit-url form (Claude cites Brave results).
- [ ] Google Business Profile: create or claim, verify (video verification is common now), primary category, services, areas,
      hours, real photos, booking link. The client keeps primary ownership; we stay manager.
- [ ] GA4 with calls/forms/bookings as key events, linked to GSC.
- [ ] NAP identical everywhere: site, GBP, every listing, schema.
- [ ] Socials and phone numbers linked both ways (site footer + schema `sameAs`, each profile links to the site).

### 3.7 Off-page (first backlinks)
- [ ] Legit citations: industry directories, chamber of commerce, the client's suppliers/partners, associations they belong to.
- [ ] Competitor backlink gap (OpenSEO `get_backlinks_profile` on 3 competitors): list links they have that we can get honestly.
- [ ] Our footer credit on client sites: branded anchor "Website by Plumber King Agency", rel=nofollow, client told first.
- [ ] Never: paid link packages, PBNs, spam profile lists, fake research uploads.

**Phase 3 gate:** every box ticked with proof in the change log. Then the client enters the maintenance loop.

---

## PHASE 4: maintenance (weekly loop, monthly report, until the client stops paying)

### Every week (same day, ~2 hours of agent work)
1. **Measure** (GSC + Bing + GBP): last 7 days vs previous 7 and vs baseline. Clicks, impressions, position, top new queries,
   indexed count. Write 3 lines: what moved, why (inferring), what's next.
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
- Re-run the `claude-seo` audit; fix new issues.
- AI visibility check: ask ChatGPT/Perplexity/Google AI Mode the client's top 5 questions; note who is cited and which pages they pulled
  (the pages they pull are the targets for links and mentions).
- Re-check GBP: photos, posts, Q&A, reviews answered.

### Every quarter
- Refresh the top 5 pages (new facts, dateModified), prune or merge pages with no impressions after 6 months.
- Redo the competitor backlink gap.

---

## PHASE 6 link: reflection (after every loop)
After each weekly round, answer in the client log: what worked, what didn't, one thing to change in THIS SOP.
If a change is proven on one client, edit this file (bump the version, one line in the changelog below) and apply it to every client.

## Changelog
- v1.0, 19 Dec 2026: first version, from plumberkingagency.com weekly rounds (Nov-Dec) and the Saudi client build (Dec).
