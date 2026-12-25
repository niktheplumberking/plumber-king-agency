# How this site is built

Astro, static. Figma (approved 24 Dec 2026) is the design, 1:1. No fact, word or picture that is not in it or in `src/data/site.ts`.

## Unit and frames
- **1rem = 10 px of the design.** Desktop (from 1000 px) = the 1440 frame, scales with the window. Below = the 390 frame, capped at 640 px wide (tablets see it centred). Write `44px` in the design as `4.4rem`. Never px, except hairlines.
- `<section class="sec s" id="...">` (full width, clips) > `<div class="stage">` (the frame, everything inside is placed in rem). Mobile first; desktop in `@media(min-width:1000px)`.
- On tablets (640 to 999) the frame is narrower than the window: backgrounds and pictures that touch the edge must cover the window (class `bleed`, or put them outside `.stage`, or draw the SVG wider with `overflow:visible`).
- Section height (since 25 Dec 2026, Nick: at least 80% of sections fit one screen, 15 to 20% taller on purpose): desktop
  target 88rem or less, max 96rem; only the chosen story sections are taller. Check with `scripts/fit.cjs`.
- The rem follows width AND height of the window (`src/styles/global.css`): `--e` = free strip each side of the 144rem
  frame, `--k` = window / frame. Full-width backgrounds: left `calc(-1 * var(--e))`, width `calc(144rem + 2 * var(--e))`,
  original height, `object-fit: fill` for torn edges. Phones under 600 px follow width only.
- **Text is in the page once.** One `<h2>` per section (`class="h"` sizes only), real `<a>`/`<button>`/`<ul>`. Art may differ per screen: `only-d` / `only-m`. Line breaks that differ: `<br class="...">` hidden by CSS.
- Classes you pass to a kit component work in your scoped `<style>`; to reach INSIDE one use `:global(img)`.

## Kit (`src/components/kit/`), use it, do not copy it
`Pic` (every photo and cut-out; AVIF/WebP; `d`, `m`, `w`, `mw`, `alt`) · `Art` (drawings over ~4 KB, `src/assets/art/*.svg`) · `Btn` (p, w, o, k) · `Icon` · `Stars` · `Logo` · `Slogan`.
Text colours and fonts: CSS variables in `styles/global.css`. Handwriting font (`--hand`) only where the design has it. The arrow is the character `→`.

## Motion
- `import { ready } from '../../scripts/site'` then `ready.then(() => { ... })`. `scrollMoment(el, (tl) => {...}, start, end)` and `getLenis` come from `scripts/motion`. GSAP plugins: import and register only what you use.
- Entrances: `data-reveal="1|2|3"` + `data-fx` (list at the top of `scripts/motion.ts`). 1 main, 2 support, 3 details. Not every element, max 2 kinds per section, different from the neighbour section.
- **Controlled:** one smooth curve from 0 to 100 %, nothing pops, snaps or stops half way. Scroll moments move with the scroll and are finished before the section leaves.
- **Real-world physics :** heavy or hanging things are simply there, they do not slide in. Things stand on a floor. A thing does not move while another layer still passes in front of or behind it.
- transform, opacity, clip-path, SVG strokes only. One writer per property: never a CSS transition on something GSAP moves (use a wrapper). `fromTo` with explicit ends. Set `transform-origin`.
- `html.motion` exists only when motion is allowed. **Without it (reduced motion, no JavaScript) everything must be visible, finished and usable.** Start states only under `html.motion`.
- Loops only with a reason, slow, and paused off-screen. Nothing blinks.

## Quality
- Contrast 4.5:1 on real pixels (large text 3:1). Tap targets 44 px on phones. Visible focus. Works by keyboard. `aria-live="polite"` for results that change.
- `alt` in Serbian for pictures that say something, `alt=""` for decoration.
- No layout shift, no work inside scroll handlers, no new packages.

## Check your section
Dev server: http://127.0.0.1:4400 . One section alone: `/dev/<Name>/?bez-vrata`.
`node scripts/shot.cjs <Name> desk|phone <outdir>` = approved picture left, yours right. `--film=6` = strip while scrolling. `--y=0.5` = window in the middle. `--w=768` = tablet. `--reduced=1`.

## Section edges (no thin lines)
- Section height = `round(down, X, 1px)`, never up: what is inside must reach past the edge (`.sec` clips it). Pictures reach 1 to 2 px over the edge.
- No `content-visibility` on joined sections. SVG strokes that draw: `pathLength="1000"`, dash 1000. Icon size only through `kit/Icon.astro`.
- Test at 2560×1318 and at real screen scale 1.25, 1.5, 1.75 (`--force-device-scale-factor`), not only with an emulated one.
