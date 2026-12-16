# Content tools handoff (scripting + editing), 16 Dec 2026

Read this before any reel script, edit or trend research for the Plumber King Agency IG
or Nick's personal brand. This repo is PUBLIC: no prices, client details or private notes here.

## Tools that load from this repo (`.claude/settings.json`)
| Job | Tool |
|---|---|
| Trend / niche research (Reddit, web, Instagram, TikTok) | `/last30days`. IG + TikTok data come from ScrapeCreators via env var `SCRAPECREATORS_API_KEY` (saved in the PLUMBER cloud environment; 1 credit per request, small balance, keep scans small). |
| Reel scripts, hooks, captions, IG plan/audit/profile, DMs | instagram-agent `ig-*` skills, written in Nick's own voice (his voice persona note) |
| Final pass on any copy | humanizer / ig-human |
| Edit reels: cuts, captions, B-roll, titles | HyperFrames (`npx hyperframes`; run `telemetry disable` first; `measure cuts|look|events --map` to copy a reference edit). ffmpeg for simple cuts. |
| Copy a motion from a site or clip | `/reanimate` (needs Bun; downloads Chromium on first run) |
| Styles, palettes, fonts | ui-ux-pro-max |
| Token saver | RTK (installed by the SessionStart hook; `rtk gain` shows savings) |
Off by default (heavy): gstack, mattpocock-skills. Turn on only for code work.

## Script rules that always apply
- Never the word "free" in IG copy, captions or DMs.
- 3 formats, never mixed: AUDIT = screen recording of a real plumber site, one flaw a plumber feels costs him customers (15-25 s). EDUCATIONAL = talking head (30-40 s, ~65-80 words). B-ROLL = camera on a tripod filming Nick doing one real task, voiceover recorded separately.
- Every script gets its own HOOK line on top (visual + on-screen text + first spoken line). Never open two scripts with the same word.
- Write in Nick's spoken voice, not AI voice. Check the count against 14 videos/week before a batch.
- Deliver scripts as one organized doc (number, company or topic, site, script). Never plain text dumps in chat.
- Post descriptions: never a transcript of the video. One problem line, then the steps the video does not say.

## Trend scan, 16 Dec 2026 (ScrapeCreators, 9 requests)
- Posts selling marketing/websites to plumbers get almost no reach (IG agency reels: 0-200 views; best TikTok ~20k).
- Plumber-made content gets 100k-700k: job clips, "ranking jobs best to worst" (460k), owner stories (~14k).
- A promo cut from a plumber client's own job photos, tagging the client: ~25k.
- Personal brand winners: morning routine with timestamps (255k), short day-in-the-life clips with a 2-word caption (103k), numbered vlog series, Bangkok list videos (44k-206k).
- Winners in the plumber niche use original audio, not trending music.
- So: PKA posts should look like plumber content with the marketing lesson inside.
