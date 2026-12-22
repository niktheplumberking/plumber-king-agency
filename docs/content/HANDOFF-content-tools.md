# Content tools handoff (scripting + editing), 16 Dec 2026

Read this before any reel script, edit or trend research for the Plumber King Agency IG
or Nick's personal brand. This repo is PUBLIC: no prices, client details or private notes here.

## Tools for content work
Missing one? `docs/sop/tool-routing.md` "Is the tool loaded?".
| Job | Tool |
|---|---|
| Trend / niche research (Reddit, web, Instagram, TikTok) | `/last30days`. IG + TikTok data come from ScrapeCreators via env var `SCRAPECREATORS_API_KEY` (saved in the PLUMBER cloud environment; 1 credit per request, small balance, keep scans small). |
| Reel scripts, hooks, post descriptions, edits | pk-brain `pka-video-scripts`, `pka-post-descriptions`, `pka-video-edit` lead; `ig-*` are helpers |
| IG plan, audit, profile, comments, DMs | instagram-agent `ig-*` skills, in Nick's own voice (pk-brain `rules/nick-voice-persona.md`) |
| Final pass on any copy | humanizer / ig-human |
| Edit reels: cuts, captions, B-roll, titles | HyperFrames (`npx hyperframes`; run `telemetry disable` first; `measure cuts|look|events --map` to copy a reference edit). ffmpeg for simple cuts. |
| Copy a motion from a site or clip | `/reanimate` (needs Bun; downloads Chromium on first run) |
| Styles, palettes, fonts | ui-ux-pro-max |
| Token saver | RTK (`rtk gain` shows savings; its hook installs it only in sessions where this is the only repo) |
Off by default (heavy): gstack, mattpocock-skills. Turn on only for code work.

## Script rules that always apply
- Never the word "free" in IG copy, captions or DMs.
- Formats, hooks, lengths, delivery and editing: repo pk-brain skills `pka-video-scripts`, `pka-video-edit`, `pka-post-descriptions`. They hold Nick's newest rules (8 formats, no on-screen hook text) and win over this file and every tool default. If pk-brain is not in the session, say so before writing.
- Never open two scripts with the same word.
- Write in Nick's spoken voice, not AI voice. Check the count against 14 videos/week before a batch.
- Never plain text script dumps in chat; delivery place is in `pka-video-scripts`.
- Post descriptions: never a transcript of the video. One problem line, then the steps the video does not say.

## Trend scan, 16 Dec 2026 (ScrapeCreators, 9 requests)
- Posts selling marketing/websites to plumbers get almost no reach (IG agency reels: 0-200 views; best TikTok ~20k).
- Plumber-made content gets 100k-700k: job clips, "ranking jobs best to worst" (460k), owner stories (~14k).
- A promo cut from a plumber client's own job photos, tagging the client: ~25k.
- Personal brand winners: morning routine with timestamps (255k), short day-in-the-life clips with a 2-word caption (103k), numbered vlog series, Bangkok list videos (44k-206k).
- Winners in the plumber niche use original audio, not trending music.
- So: PKA posts should look like plumber content with the marketing lesson inside.
