# Design rules: what Nick praised and what he called lazy (read before every design)

Plumber King Agency. v1.5, 24 Dec 2026. Owner: Nick. Kept current by Claude.
Built from Nick's reviews of every client design, Nov to Dec 2026. Every new review adds or sharpens a rule here the
same day (`knowledge-intake.md` log row). Client-specific detail stays in private project memory; this file holds the rule.
Used by checklist lines DS-02 to DS-10 (`05-master-checklist.md`). Homepage block order: `02a-homepage-cro-sop.md`.

## The bar
Every section must pass Nick's "wow" eye test. "Built in 10 seconds" or "built in half an hour" means it failed.
Too empty fails too: a section needs supporting objects, not one lonely block.
The end of the page gets the same effort as the hero. Treat every section as if it were the first one.
**Say the ambition out loud.** Claude keeps visuals simple unless the request asks for more, so every design or build brief
(also to a helper agent) names the wow idea of each section and says: "make the visuals richer; simple is a fail here".

**Which file wins:** on LOOK this file beats `02a-homepage-cro-sop.md`; 02a decides which blocks exist and what they say.

## Balance: a real website, not a world (Nick, 23 Dec 2026)
- The target is a HYBRID site: immersive sections (big scenes, objects that act as the interface) mixed with standard content
  sections, with fewer immersive than standard. Inner page = immersive hero plus one more. Random objects and scenes that do
  not explain the section make the site look AI built: leave them out. The other sections are NORMAL: understood in a second, familiar to local visitors, with real photos, clear lists,
  a clear button. Too much innovation breaks every pattern people know, tires the eye and does not convert.
- Normal does not mean lazy: the Banned list below still applies (no left/right boxes, no card grids, no divider lines).
  Every normal section also needs a reference, a real photo or a real layout idea; flat colour plus text, section after
  section, was rejected. Joins between two normal sections get the same care as the big scenes.
- All pages of one site have the same balance. No strong first pages and thin later ones.
- A long guide or article is never one text block: split it into steps, bring it in slowly, let the reader try something.
- An object must make sense for what it shows. Fail example: a garage door that opens onto a Google map.
- A map is shown whole and cleanly framed, never with half a label or half a button at the edge.
- Reviews appear several times across the site and on every inner page, each time in another form (one big quote, a rating
  with stars, a moving band, a short line by a button). Here and there, not in every section. Only real reviews, word for word.

## Reference round: the start of every project (Nick, 24 Dec)
Nick: "when planning and starting the project, we should always revisit these websites and extract as much data/design
ideas as possible, and work from there."
1. When: during idea research, before the wireframe, the direction or any frame. Every new project, every time, also a
   homepage concept before a call. Old finds from another client don't count as the round.
2. Where, all of them: 21st.dev first, then Pinterest, Dribbble, Land-book, Awwwards, then MotionSites as an extra shelf.
   How to open each one: `tool-routing.md`, row "Reference round".
3. Search the trade AND outside it (the client's owned object, the mood, one section type at a time: hero, reviews, footer).
   Plumber results alone look like every other plumber site.
4. Take as many ideas as you can: layout, section joins, type, colour, image treatment, motion. Each kept one gets a link
   and one "what to take" line in the component map. Then work from that list.
5. Take ideas and structure, re-skinned to the client's brand; never a whole design 1:1, nor its pictures or text. Code comes
   only from 21st.dev. Everything still passes the banned list below.
6. A site that would not open is written down as "not opened", with the reason. Never pretend it was checked.

## Method, every section, every page (start from a blank section)
1. Decide first: layout, details, button or not, reviews or not, photos or not, background (flat colour with a
   NON-horizontal divider into the next section, or a photo with gradient/blur, animation, shadow).
2. Pull candidates from 21st.dev FIRST for that section type, plus the finds of the reference round above. Reusing a layout from
   another client's site is fine with a twist; never repeat a layout within one site.
   Allowed repeats: header, footer, utility bar and the final CTA.
3. Break the eye pattern: put things where people don't expect them. Shaped, cut-corner or tilted images, not plain rectangles.
4. Plan CRO (proof, reviews, results where they persuade), motion (GSAP + parallax) and SEO (titles, alt text) per section.
5. Each section tells its own story and leads into the next one.
6. Proof sections show proof (stars, counts, platform marks, real photos), never text only.

## Hero
- References first (the reference round above, plus real agency sites), then build from them. Never design a hero from memory.
- Real photos of a person are always properly centred: face centred inside its own frame or crop (the frame may sit anywhere), never cut at the head.
- A dramatic, serious background plus a REAL photo of the boss or crew, with plenty of trust badges (desktop: centred).
- One clear message. H1 = trade + town, can be two colours. The form may straddle the hero edge.
- Mobile: owner photo big and centred, drop the trust badges, a clean transition into section 2, nothing overlapping.
- Logo stamp: logo only, no extra outline shape around it.

## Banned (each one has been corrected more than once)
- H2 top-left + subtitle top-right + a grid of cards below. Repeated left-title/right-subtitle + box grids in every section.
- Plain pale sections with a centred heading + white cards/bars in a row (typical lazy Process / FAQ / Contact).
- Generic eyebrow labels with a red dot, tiny "01/02/03" labels everywhere, hints like "scroll to shuffle".
- Photo collages and stacked photo grids. (A few tilted, natural-looking photos are fine.)
- Drawn horizontal divider lines (a plain rule between sections; a normal straight section edge is allowed, see "Transition"). Use wave/flow shapes or the client's own motif.
- Flat one-colour background + phone mockup left + title/subtitle/button right.
- Yellow notes or annotations on the design. Open questions go in a separate list for Nick and the client.
- Plain boxes and arrows, transitions that are too simple.
- Pages built from left/right content-split sections (text on one side, a box, photo or list on the other), one after another. Every section needs its own layout idea (centred, full-bleed, ticker, timeline, index in big type).
- Inner-page heroes weaker than the homepage hero (a light strip with a photo on the right). Every page hero is as serious as the homepage one.

## What works (praised)
- A full design language per client: colour play, an owned motif (e.g. a water drop, three strips, a hex nut, a stamp),
  wavy dividers with a thin accent line, nothing repeating.
- **Transition from one section to another: two options (Nick, 23 Dec 2026).** (a) A designed transition, his favourite and
  our default: shapes and smooth joins, where the picture or colour of one section runs into the next one (floor that
  continues, paint that becomes the sky, a fade into night). In this option no straight horizontal line may stay visible;
  a flat colour strip under a picture is a fail. (b) A normal straight edge between two sections. That is fine too, it
  does not have to be (a) 100% of the time, and then this rule does not apply. Pick per join, on purpose.
  When Nick criticises or calms a section, keep its join: he means the section, never the transition (Nick, 23 Dec 2026).
  Build the join from the goods or trade of that page (combed adhesive, tiles, boards, drips), away from text and buttons.
- Rich details across section seams: in-between elements that overlap two sections. A wavy strip must overlap the
  seam so it reads as a transition, and the next section's background must never show above or behind the strip.
- A giant footer wordmark, words allowed to bleed off screen or offset (one word right, one left).
- Real proof on the page: a quote wall from real video reviews, an infinite review ticker, a real Google Maps area screenshot.
- Big centred section headings, alternating light and dark sections, a full-bleed map, an emergency/24h element.
- CTA banners in the headline font, all caps, the same across the site. A "call the family" CTA needs a family photo.
- An FAQ that looks like an FAQ.
- Showcase pages (our work, reviews) get their own hero.
- Inner-page heroes: a dark, serious panel, the real person's photo centred in an arch, a giant page word behind, listing badges along the bottom. Below it: big centred type, pipe timelines, a ticker, a fanned stack of real builds, dark/light bands joined by waves.

## Eye hierarchy
1 = primary: title + hero visual. 2 = nav, subtitle, buttons. 3 = small details, used sparingly.

## Motion and interaction (built sites)
- Every motion is CONTROLLED: one continuous ease-in-out from 0 to 100%. Never pops, snaps or half-stops.
- Objects follow physical logic (a sign hangs on two straight cables, tags hang from a pipe, no unlabelled icons).
- Entrances are seen, but a fast scroll never shows an empty section. Entrance moves go on the photo's wrapper; parallax inside the frame stays on the image (Nick, 18 Nov). One writer per CSS property.
- Layouts scale above 1440 px; test at 2K.
- Add interaction (tear-off strips, a play button) and idle life, never at the cost of reading.

## Grid and finish
- Header items align to the grid edges, left and right. Paired buttons are the same height.
- No text overlaps text, photos or lines. Decorative stamps never cover text. Nothing covers a face.
- Every page gets full content (many sections, unique layouts), including privacy, terms and thank-you pages.
- Mobile QA (no overlap, touching or bad breaks) before any build. Re-check overlaps after resizing any frame.
- One Figma page per company (Nick, 17 Nov): a redo is rebuilt on the same page; never a second or "old" page.

## Redesigns of an existing site
- Stay true to the old site's copy and structure; upgrade the design, don't invent content.

## Changelog
- v1.5, 24 Dec 2026: reference round at the start of every project, fixed list of sites.
- v1.4, 23 Dec 2026: hybrid site, one scene besides the hero, same level on every page, guides split into steps.
- v1.3, 23 Dec 2026: balance of scenes and normal sections; objects must make sense; maps whole; more reviews, many forms.
- v1.2, 22 Dec 2026: 02b wins over 02a on look; ambition named in every brief; allowed repeats listed; proof shown, not told.
- v1.1, 20 Dec 2026: no left/right-split pages; inner heroes as serious as the home hero; references first; photos centred.
- v1.0, 19 Dec 2026: moved from private memory logs (praise log, section method) into the SOP so every session reads it.
