# SOP system (single source of truth for every client project)

Both Claude projects (WFACT 3.0 and PLUMBER KING AGENCY) read these files. They win over memory notes.
This repo is public: process only. Prices, client facts and in-house sales rules stay in private project memory.

## Which rule wins
1. Safety and approval gates: the stricter one stays. Only Nick's explicit words for that exact gate ("yes upload", Figma approval) open it;
   a general yes does not.
2. Nick's words in the current thread.
3. These files: `02b` on look, `02a` on homepage content, `04` on SEO, `05` on order and proof.
4. Skills: `pka-client-site`, `pka-site-craft`, then `plumberking-site-playbook`. Reel scripts, edits and descriptions: the `pka-*` content skills lead.
5. Memory notes (facts and state).

If a lower source holds a NEWER dated rule from Nick, follow the newer rule and fix the older file the same day.
If two of Nick's rules clash and dates don't settle it, ask him one yes/no and delete the loser.

## Our own agency site (this repo)
- Author name on pages, bylines and listings: **Nick Sukunda**. Company: Bennett & Co LLC.
- No agency prices on the site or any public page (Nick, 8 Dec 2026). Exception: directory rate fields he approved (9 Dec).
- As of 22 Dec 2026 the live site is built from branch `claude/project-thread-vosfd8`, which is ahead of `main` (delete this line once merged). Never build or upload from `main`
  until that branch is merged: it would roll the live site back.

## Files
| File | What it is |
|---|---|
| `05-master-checklist.md` | **The tick list.** Copy per client, tick line by line with proof (start here) |
| `00-client-lifecycle.md` | The 6-phase loop explained: goal, steps, gates |
| `stages/` | One contract per phase: which file to load, what comes out, what checks it (ICM structure, 22 Dec 2026) |
| `02a-homepage-cro-sop.md` | Phase 2-3 detail: high-converting plumber homepage (v1.4) |
| `02b-design-rules.md` | Phase 2-3 detail: every design rule Nick taught (praised, banned, method, motion) |
| `04-seo-sop.md` | Phase 4 detail: SEO setup and maintenance (owned by the SEO thread) |
| `seo-game-plan.md` | The one-page SEO game plan Nick says out loud (owned by the SEO thread) |
| `tool-routing.md` | Which tool for which job, by phase |
| `knowledge-intake.md` | Self-update rule + log of every tool/reel/lesson and where it went |
| `templates/` | Client intake sheet, reflection sheet, citation sheet |
| `audit-2026-12-19.md` | Honest audit of what existed before this SOP set |

Private companions (project files, WFACT 3.0 project): `plumber-king-agency/sop/one-call-close-sop.md` (sales call
script), client folders `plumber-king-agency/clients/<slug>/`.
