# Tool routing: which tool for which job (read before any task)

v1.0, 19 Dec 2026 (moved here from project memory so both projects read the same list). Rule from Nick (16 Dec 2026):
always pick the best tool yourself; never wait for Nick to name a skill. New tools are added only after a live test
(`knowledge-intake.md`). Anything needing Nick's account or money = one yes/no.

## By lifecycle phase
| Phase | Job | Tool |
|---|---|---|
| 1 Onboarding | Business + competitor research | OpenSEO MCP (SERP, local results, domain overview), `pka-seo` competitor pages, web search |
| 1 Onboarding | Real customer wording, trends | `/last30days` (Reddit, web; IG/TikTok via ScrapeCreators, small balance) |
| 2 Design | Section references | 21st.dev MCP first, then Dribbble/Awwwards |
| 2 Design | Styles, palettes, fonts | ui-ux-pro-max |
| 2 Design | Figma frames | Figma MCP (`use_figma`; set the current page every call) |
| 2 Design | Copy a motion from a site or clip | `/reanimate` (needs Bun) |
| 3 Development | Code + motion | Next.js/Astro static, GSAP + Lenis |
| 3 Development | Images/video | Higgsfield (ask before more than 30 credits; few AI photos, each approved) |
| 2-3 QA | Yes/no gates, second opinion | jev-judge (max 5 calls per task), a second agent |
| 3-4 SEO | Full audit, schema, GEO checks | `pka-seo` (the claude-seo toolkit, renamed because "claude-" names are reserved) + plumberking-site-playbook; second audit: OpenSEO `run_site_audit`. Installed in every PLUMBER session |
| 2-4 SEO | Keywords, rank tracking, backlinks, GSC data | OpenSEO MCP |
| 4 SEO | AI search visibility | ChatGPT fan-out method, OpenSEO AI visibility (paid per check: ask first) |
| 4A Setup | GSC, Bing, GBP, Hostinger, listings | Claude in Chrome in Nick's browser (Nick types passwords himself) |
| 4A Setup | Fast indexing | IndexNow, Bing URL submission, Brave submit |
| 4B Content | Article drafts | Claude + information-gain interview; final pass humanizer |
| 5 Handoff | Testimonial scripts, posts | instagram-agent ig-* skills in Nick's voice, humanizer |
| any | Reels: cuts, captions, B-roll | HyperFrames (`npx hyperframes`, run `telemetry disable`), ffmpeg |
| any | Find anything in our files | graphify map (`graphify query "<question>"`) |
| any | Save tokens | RTK (SessionStart hook; `rtk gain`) |
| outreach | Cold email | Sellbird (own thread) |

## Installed but off (heavy, about 6 KB of context each)
gstack, mattpocock-skills. Turn on for code-heavy work: `claude plugin enable gstack@gstack --scope project`.

## Not used (tested, rejected)
TrendRadar (Chinese platforms only), Hypit (AI actors). Waiting on Nick: OpenShorts, Postiz.
