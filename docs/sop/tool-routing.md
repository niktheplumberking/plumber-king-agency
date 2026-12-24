# Tool routing: which tool for which job (read before client, SEO, design or content work)

v1.3, 24 Dec 2026 (moved here from project memory so both projects read the same list). Rule from Nick (16 Dec 2026):
always pick the best tool yourself; never wait for Nick to name a skill. New tools are added only after a live test
(`knowledge-intake.md`). Anything needing Nick's account or money = one yes/no.
Quality not there yet, or Nick unhappy with it: search for a better skill or tool without being asked (`find-skills` in repo `pk-brain`) and
put the suggestion in the first lines of the message. Install only after his yes. Full rule: `pk-brain` `_shared/rules.md`.

## Is the tool loaded?
`.claude/settings.json` does not reliably load plugins in a session with several repos (tested 22 Dec 2026: 5 of 6 were missing).
The PLUMBER environment installs them instead. Check with `claude plugin list`; if one is missing, install it and start using it
from its `SKILL.md` in `~/.claude/plugins/cache/`:
`claude plugin marketplace add <repo> && claude plugin install <name> --scope user`

| Name | Repo |
|---|---|
| `last30days@last30days-skill` | `mvanhorn/last30days-skill` |
| `humanizer@humanizer` | `blader/humanizer` |
| `hyperframes@hyperframes` | `heygen-com/hyperframes` |
| `ui-ux-pro-max@ui-ux-pro-max-skill` | `nextlevelbuilder/ui-ux-pro-max-skill` |
| `instagram-agent@instagram-agent-skill` | `Jakeschincariol/instagram-agent-skill` (repo pk-brain has its own copy of the `ig-*` skills) |

`pka-seo` scripts say "setup required"? Run `python3 plugins/claude-seo/scripts/runtime.py setup` (about 30 seconds).

## By lifecycle phase
| Phase | Job | Tool |
|---|---|---|
| 1 Onboarding | Business + competitor research | OpenSEO MCP (SERP, local results, domain overview), `pka-seo` competitor pages, web search |
| 1 Onboarding | Real customer wording, trends | `/last30days` (Reddit, web; IG/TikTok via ScrapeCreators, small balance) |
| 2-3 Design + build | Method, behaviour rules, final QA | `pka-client-site`, `pka-site-craft`, `apple-design`, `apple-website-checklist` in repo `pk-brain`, `.claude/skills/<name>/SKILL.md`. Not listed as skills? Read the files. Ignore pk-brain's old copy of the homepage SOP; `02a` here is the current one. Repo not in the session? Say so before designing |
| 2 Design | Section references | 21st.dev MCP first: `mcp__21st_dev__find` with one section type per search (e.g. "plumber pricing section"; `type: component` for library blocks), then `find` with the result's `id` for the code; then the finds of the reference round |
| 1-2 Idea research, start of every project | Reference round (rule: `02b` "Reference round") | Tested 24 Dec 2026. Pinterest, Land-book, Awwwards, Dribbble: Claude in Chrome in Nick's browser (Pinterest is signed in there). Without his Chrome: Dribbble opens in the cloud browser, Pinterest shows a sign-in box over the results, Land-book has a robot check and Awwwards failed. Never click through a robot check. Close the tabs after |
| 1-2 Idea research, start of every project | Extra shelf after the sites above | MotionSites MCP: `find_designs`, `search_prompts`, then `get_prompt` (20 opens a day). Good for footers, scroll-motion ideas, inner heroes with a centred person. Only ideas: no templates, videos, page plans or its code, and never its prompt text or code in a public repo (its terms) |
| 2 Design | Styles, palettes, fonts | ui-ux-pro-max |
| 2 Design | Figma frames, websites and apps | Figma MCP: `create_session` first, load Figma's own skills for the job (table "Figma's own skills" below), then `use_figma`; set the current page every call |
| 2 Design | Copy a motion from a site or clip | `/reanimate` (needs Bun) |
| 3 Development | Code + motion | Next.js/Astro static, GSAP + Lenis: always when a site needs motion, set up from the tested kit in skill `gsap-lenis` (repo `pk-brain`); `mcp__21st_dev__check` on the UI files afterwards |
| 3 Development | Images/video | Higgsfield (ask before more than 30 credits; few AI photos, each approved) |
| 2-3 QA | Yes/no gates, second opinion | jev-judge (max 5 calls per task), a second agent |
| 3-4 SEO | Full audit, schema, GEO checks | `pka-seo` (the claude-seo toolkit, renamed because "claude-" names are reserved) + plumberking-site-playbook; second audit: OpenSEO `run_site_audit` (settings: `04` 4A.1). Installed in every PLUMBER session |
| 2-4 SEO | Keywords, rank tracking, backlinks, GSC data | OpenSEO MCP |
| 4 SEO | AI search visibility | ChatGPT fan-out method, OpenSEO AI visibility (paid per check: ask first) |
| 4A Setup | GSC, Bing, GBP, Hostinger, listings | Claude in Chrome in Nick's browser (Nick types passwords himself) |
| 4A Setup | Fast indexing | IndexNow, Bing URL submission, Brave submit |
| 4B Content | Article drafts | Claude + information-gain interview; final pass humanizer |
| 5 Handoff | Testimonial scripts, posts | instagram-agent ig-* skills in Nick's voice, humanizer |
| any | Reels: cuts, captions, B-roll | HyperFrames (`npx hyperframes`, run `telemetry disable`), ffmpeg |
| any | Find anything in our files | the knowledge map in repo `pk-brain`: `bash _tools/map.sh "2 to 4 key words"` (installs graphify if missing, refreshes itself); then `rg`/grep |
| any | Find a ready-made skill for a task nothing listed covers | skill `find-skills` in repo `pk-brain`; it finds and checks, installing needs Nick's yes |
| any | Save tokens | RTK, only in a session that has this repo alone (hooks do not run in sessions with several repos) |
| any | Structure a folder, repo or knowledge base | skill `icm-architect` in repo `pk-brain` |
| outreach | Cold email | Sellbird (own thread) |

## Figma's own skills (Nick, 24 Dec 2026: every thread loads them for Figma work)
They come with the Figma connection, nothing to install. Open one with `mcp__Figma__get_figma_skill`, uri
`skill://figma/<name>/SKILL.md`; the full list is `skill://index.json`. Load only what the job needs.

| Job | Load |
|---|---|
| Anything drawn or changed in a Figma file | `figma-use`, always first |
| A page or app screen | + `figma-generate-design` |
| Colours, text styles, buttons and other shared parts with all their states | + `figma-generate-library` |
| Links between screens, a click-through demo for the client | + `figma-add-prototyping` |
| Animation inside Figma | + `figma-use-motion` |
| Depth, tilt, 3D / a moving or textured effect (only when the design asks for it) | + `figma-3d-transforms` / `figma-shaders` |
| Turning the approved Figma into code | `figma-design-to-code`; animated parts + `figma-implement-motion` |

They say how to build the file, not how it should look: `02b` and the client's brand win on every look question. Where they say to reuse
a ready-made library, use the client's own parts, not a public kit. Their image and drawing tools can use Figma AI credits.

## Installed but off (heavy, about 6 KB of context each)
gstack, mattpocock-skills. Turn on for code-heavy work: `claude plugin enable gstack@gstack --scope project`.

## Not used (tested, rejected)
TrendRadar (Chinese platforms only), Hypit (AI actors). Waiting on Nick: OpenShorts, Postiz.
