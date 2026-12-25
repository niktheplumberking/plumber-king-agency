# Knowledge intake: how new tools and lessons get into the SOPs (self-update rule)

v1.0, 19 Dec 2026. Rule from Nick (19 Dec 2026): every new tool, video, reel or idea he gives is folded into the
SOPs the same day, so quality only goes up and he never has to repeat himself.

## The rule (every thread, both projects)
1. **Same day.** When Nick shares a reel, tool, guide or lesson, the thread that receives it:
   - studies it fully (transcript, DM-locked resources fetched first; no verdict before all info is in),
   - writes the verdict (use / park / skip, with the reason) in the research notes,
   - if "use": edits the SOP phase it belongs to (`00-client-lifecycle.md`, `04-seo-sop.md`, `02a-homepage-cro-sop.md`)
     **and** `tool-routing.md`, in the same commit,
   - adds one row to the log below.
2. **Install = test.** A tool is only listed in `tool-routing.md` after a live test in this environment worked.
   Until then it is "installed, not tested".
3. **Nick decides installs and money.** Anything that needs his account, a purchase or a public post = one yes/no.
4. **Reflect after every client phase** (`templates/reflection.md`), and turn each lesson into an SOP edit + a log row.
5. **One source of truth.** These files in `docs/sop/` win. Project memory only points here and holds private facts
   (prices, client details, Nick's in-house rules). If memory and an SOP disagree, fix the older one the same day.
6. **Monthly check (first Monday).** Re-read `tool-routing.md` and this log: anything listed but not used in a month
   is either used or removed. Rebuild the graphify map.

## Knowledge log (newest first)

Phase numbers in rows before 19 Dec v2 use the old numbering (2 = design + build, 3 = SEO setup, 4 = SEO loop, 5 = close). Now: 1 Onboarding, 2 Design, 3 Development, 4 SEO (4A/4B), 5 Handoff, 6 Reflect.

| Date | Input from Nick | Verdict | Folded into |
|---|---|---|---|
| 25 Dec 2026 | Reel by Ken Van Vorhis: Claude + Google Keyword Planner + page templates to "rank #1" (his site checked the same day: 734 pages, 631 US keywords, about 250 visits a month from the top 25) | Method: already ours (keyword map, schema, OpenSEO). Take: "how much does it cost" guides. Skip: a page for every brand x city | `04-seo-sop.md` 4A.2, cost questions |
| 24 Dec 2026 | A skill for "Figma UI/UX work for websites and applications"; "write the right ones into the SOP so every thread loads them" | Use Figma's own skills, already in the connection. Skipped after reading the source: Impeccable (one with/without test on app screens gave nearly the same findings; downloads a program), figma-designer (one font, flat backgrounds, 60px heading), mobile-app-ui-design (basic, fails 1 of 3 safety checks) | `tool-routing.md` "Figma's own skills"; stage 02; skill `pka-client-site` in repo `pk-brain` |
| 24 Dec 2026 | "Whenever ... the quality is not there ... search and find the best possible skill or tool ... give it to me as a suggestion ... at the beginning of a message" | Use, in every thread. Search without being asked, suggest first, install only after his yes | the rule: repo `pk-brain` `_shared/rules.md`; pointer in `tool-routing.md` and stage 06 |
| 24 Dec 2026 | A tool that finds the right skill for any project: `find-skills` (Vercel) | Use, tested. Install counts can mislead (a result with 33.7K installs had 9 GitHub stars), so read the source first | repo `pk-brain` `.claude/skills/find-skills`; `tool-routing.md` |
| 24 Dec 2026 | Pinterest, Dribbble, Land-book, Awwwards: "when planning and starting the project, we should always revisit these websites and extract as much data/design ideas as possible, and work from there" | Use. All four open in Nick's Chrome; from the cloud only Dribbble fully | `02b-design-rules.md` v1.5 "Reference round"; `05` DS-03; `00` phase 2; `tool-routing.md`; skill `pka-client-site` in repo `pk-brain` |
| 24 Dec 2026 | MotionSites MCP: count it only if it fits our SOPs | Use as an extra reference shelf only. Its templates, videos, page plans and code don't fit | `tool-routing.md`; `02b` "Reference round" |
| 24 Dec 2026 | Official GSAP and Lenis packages: "make sure they're fully installed as they should and that you always use them WHEN needed" | Use. GSAP 3.15.1 and Lenis 1.3.32 tested together on a real build | Skill `gsap-lenis` in repo `pk-brain` (kit, test, which plugin for which job); `tool-routing.md` |
| 24 Dec 2026 | Edward Sturm reel: Google hitting whole sites for bulk AI pages (checked against Google's spam policy, "scaled content abuse") | Use the warning, not the fear: AI writing is allowed, bulk pages without value are not | `04-seo-sop.md` rule 2, penalty safety |
| 23 Dec 2026 | Graphify in every new thread, with the brain in the map | Use, tested. It matches headings, not meaning | repo `pk-brain` `_tools/map.sh`; `tool-routing.md` |
| 23 Dec 2026 | "Hybrid. That is what I like ... mix between those"; too much immersive, "since we've got lots of random content, it may trigger the user to think this is AI built"; later pages too simple, not at one level | Use | `02b-design-rules.md` v1.4, part "Balance" |
| 23 Dec 2026 | "I don't want to have every single section being like this ... we need normal sections as well"; more reviews, shown in many ways | Use | `02b-design-rules.md`: new part "Balance: a real website, not a world" |
| 23 Dec 2026 | "To always have a smooth transition from one to another section. That's really, really important" | Use | `02b-design-rules.md`: designed transitions between sections, a normal straight edge stays allowed (his correction, same day) |
| 22 Dec 2026 | icm-architect (Jake Van Clief): "follow the structure, and this is the structure we'll use", for the whole Claude setup | Use for how files, rules and clients are organised. It does not change design rules | `AGENTS.md`, `docs/sop/stages/` (one contract per phase); repo pk-brain: `clients/`, `business/`, `_shared/`, skill `icm-architect` |
| 22 Dec 2026 | "Review all my SOPs and the whole Claude setup with the new Opus and fix what you see fit" | Use | Clashing rules settled by date, dead tool names and steps that could not be run fixed in `02a` `02b` `04` `05` `00` `tool-routing.md`; "Which rule wins" order in `README.md` |
| 19 Dec 2026 | "Hero sections of the pages are terrible... stop placing left right content in sections and calling that a page... reference first, then build... my pictures always centred" | Use | `02b-design-rules.md` v1.1 (banned split pages + weak inner heroes; references first; photos centred) |
| 19 Dec 2026 | "Save what I teach you as we work, for long-run success" | Use | Design praise/lazy log + section method moved from private memory into `02b-design-rules.md`; checklist RF-01b makes every review a rule the same day |
| 19 Dec 2026 | "Break the whole SOP into one checklist by phase, check 1 by 1, always the same steps" | Use | New `05-master-checklist.md` (copied per client, tick = proof); lifecycle v2.0 renumbered to Nick's 6 phases; CLAUDE.md now requires the client checklist |
| 19 Dec 2026 | "Do we follow the same in-depth strategy every time, incl. uploads to Crunchbase, DesignRush etc.?" | Gap found: citations step had no fixed list | `04-seo-sop.md` v1.1 (4A.7 ordered citation list, 4A.8 agency listings), `templates/citation-sheet.md` |
| 19 Dec 2026 | "One SOP system for every client" | Use | This folder (lifecycle SOP, intake rule, tool routing, templates) |
| 16 Dec 2026 | claude-seo v3 + plumberking-site-playbook | Use (live audit ran, score 73/100 on our site) | Phase 2 QA + Phase 3 in lifecycle; `tool-routing.md`. NOTE: renamed `pka-seo`; loads on main via PR 6 |
| 16 Dec 2026 | 6 AI-tool reels + plugin guide: last30days, humanizer, instagram-agent, HyperFrames, ui-ux-pro-max, reanimate, RTK, gstack, mattpocock-skills | Use (loaded via `.claude/settings.json`); gstack + mattpocock installed but off | `tool-routing.md`, `docs/content/HANDOFF-content-tools.md` |
| 16 Dec 2026 | TrendRadar, Hypit | Skip (Chinese platforms only / AI actors clash with real-person rule) | `tool-routing.md` (not used) |
| 16 Dec 2026 | OpenShorts, Postiz | Waiting on Nick's pick | `tool-routing.md` |
| 16 Dec 2026 | ChatGPT fan-out method (AI search visibility) | Use | Phase 3/4 (AI visibility check), `tool-routing.md` |
| 16 Dec 2026 | Sellbird (cold email) | Use, own thread | `tool-routing.md` |
| 14 Dec 2026 | Same-name social profiles as backlinks reel | Skip new socials (mostly nofollow; IG + FB already link) | Phase 3 note (socials = entity signal, not ranking power) |
| 8 Dec 2026 | GSC long-question regex (8+ word queries, CTR <1%, H2 word for word) | Use | Phase 4 step 2 |
| 8 Dec 2026 | Competitor backlink gap (Claude compares link lists) | Use via OpenSEO | Phase 3 off-page, Phase 4 step 4 |
| 8 Dec 2026 | Information-gain interview per article | Use | Phase 4 step 3 |
| 8 Dec 2026 | "Next year" guides, short answer-first LinkedIn articles | Use | Phase 4 step 3 |
| 8 Dec 2026 | Do-follow backlink lists | Partly (legit business profiles only) | Phase 3 off-page |
| 8 Dec 2026 | Cloudflare "search for agents", Zenodo papers, 20 Gamma decks, Reddit, autopilot landing pages | Skip (DNS rule, reputation/spam risk) | Not used |
| 8 Dec 2026 | OpenSEO (paid Base plan, MCP) | Use | Phase 1 research, Phase 2 keyword map, Phase 3-4 |
| 30 Nov 2026 | Weekly SEO round on our own site | Use | Phase 4 loop |
| 17 Nov 2026 | pka-site-craft method (how United/Paul quality was reached) | Use | Phase 2 step 2 |
| Nov 2026 | graphify (shared map of all files) | Use, but map is structure-only and goes stale | Rule 6 (monthly rebuild); `tool-routing.md` |

Older inputs (Oct-Nov 2026: Ed's site formula, Hormozi content, IG content system) live in `02a-homepage-cro-sop.md`
and project memory.
