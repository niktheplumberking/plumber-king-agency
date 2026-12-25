/*
 * GSAP + Lenis starter kit. Copy into a site as src/scripts/motion.ts, with motion.css and motion-guard.html.
 * Tested with gsap 3.15.1 + lenis 1.3.32 (kit/test). Rules and choices: SKILL.md of skill gsap-lenis.
 *
 * Page: put the content in <main>, and [data-loader] as a direct child of <body>.
 *   data-enter="1..n"    first screen: the number IS the hierarchy (1 is seen first). Same number = together.
 *   data-reveal="1|2|3"  on scroll: 1 main (0 s), 2 support (+0.15 s), 3 details (+0.3 s)
 *   data-fx="up|left|right|scale|fade|clip|pop|lines|settle"   default: up
 *       settle = never hidden, only 1.06 -> 1. Use it for the hero photo, so it stays the fast first paint (LCP).
 *       lines  = headline line by line. Plain text only: with a link, button or other data-* inside it plays "up".
 *   data-in              hero and header parts: moved only by entrance.ts
 *   data-loader          the door (cover). Its animation lives in entrance.ts.
 *
 * CHANGED from the kit: startMotion takes the whole entrance as one timeline, because the approved entrance starts the
 * headline while the roof is still landing. The kit's own loader runner would wait for the cover first.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

type Fx = { from: gsap.TweenVars; to: gsap.TweenVars };

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;
let stopCurrent: (() => void) | null = null;
export const getLenis = () => lenis;

const isOn = () => document.documentElement.classList.contains('motion');
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function effect(name: string): Fx {
  const phone = matchMedia('(max-width: 999px)').matches, side = phone ? 40 : 80;
  // Inner pages stand closer together: a line that rises from far below would cross the one under it.
  const rise = document.documentElement.dataset.home !== undefined ? 60 : phone ? 22 : 32;
  const to = { x: 0, y: 0, scale: 1, opacity: 1, duration: 1, ease: 'power3.out' };
  switch (name) {
    case 'left': return { from: { x: -side, opacity: 0 }, to };
    case 'right': return { from: { x: side, opacity: 0 }, to };
    case 'scale': return { from: { scale: 0.92, opacity: 0 }, to };
    case 'fade': return { from: { opacity: 0 }, to: { opacity: 1, duration: 1, ease: 'sine.inOut' } };
    case 'pop': return { from: { scale: 0.6, opacity: 0 }, to: { ...to, duration: 0.6, ease: 'back.out(2.2)' } };
    case 'settle': return { from: { scale: 1.06 }, to: { scale: 1, duration: 1.6, ease: 'power2.out' } };
    case 'clip': return {
      from: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 },
      to: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.2, ease: 'power3.inOut' },
    };
    default: return { from: { y: rise, opacity: 0 }, to };
  }
}

/** Plays one element in. fromTo with explicit end values, then leaves no inline styles behind. */
function play(el: HTMLElement, delay = 0) {
  const name = el.dataset.fx || 'up';
  if (el.dataset.shown !== undefined) return;
  el.dataset.shown = '';
  if (name === 'lines' && !el.querySelector('a, button, input, [data-enter], [data-reveal]')) {
    // Split now, not at page load, so it fits the current width. Back to normal text when done.
    // A <br> hidden at this width must not break the line, so it leaves for the time of the move.
    const html = el.innerHTML;
    el.querySelectorAll('br').forEach((b) => { if (getComputedStyle(b).display === 'none') b.remove(); });
    const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
    // The mask leaves room for the tails of g, j, p, for Š and Ž, and for a line wider than its box.
    (split.masks as HTMLElement[]).forEach((m) => { m.style.overflow = 'visible'; m.style.clipPath = 'inset(-.16em -2em -.24em -2em)'; });
    gsap.fromTo(split.lines, { yPercent: 135 },
      { yPercent: 0, duration: 0.9, delay, stagger: 0.1, ease: 'power3.out', immediateRender: true, lazy: false, onComplete: () => { split.revert(); el.innerHTML = html; } });
    return;
  }
  const { from, to } = effect(name === 'lines' ? 'up' : name);
  gsap.fromTo(el, from, { ...to, delay, immediateRender: true, lazy: false, clearProps: 'transform,opacity,clipPath' });
}

/** First screen, in order of data-enter. */
function enter(step = 0.12) {
  const els = gsap.utils.toArray<HTMLElement>('[data-enter]');
  // Slow line: the visitor is already reading the first screen. Then it simply stays (class from the head, Base.astro).
  if (document.documentElement.classList.contains('late')) { els.forEach((el) => (el.dataset.shown = '')); return; }
  const ranks = [...new Set(els.map((el) => Number(el.dataset.enter)))].sort((a, b) => a - b);
  els.forEach((el) => play(el, ranks.indexOf(Number(el.dataset.enter)) * step));
}

/** The window crossed 1000 px (a tablet turned): the page has another layout. Finish the entrance, forget its start states, measure again. */
function onLayout(tl: gsap.core.Timeline | undefined) {
  tl?.progress(1);
  requestAnimationFrame(() => {
    document.documentElement.classList.add('entered');
    gsap.set('.hd-bar, .hd-board, .hd [data-in], .hd [data-item], .hd .slog, .hero [data-in], .hero .lead, .hero .rate, .hero .callw, .hero [data-man]', { clearProps: 'transform,opacity,clipPath' });
    marks.forEach((m) => m.kill()); reveals(); ScrollTrigger.refresh();
  });
}
let marks: ScrollTrigger[] = [];
const first = (el: Element): Element => { const c = [...el.children].filter((x) => x.getClientRects().length); if (!c.length) return el; return c.map((x) => (x.classList.contains('g') ? first(x) : x)).reduce((a, b) => (b.getBoundingClientRect().top < a.getBoundingClientRect().top - 1 ? b : a)); };

/** Everything below: once, when well inside the window. clamp() so the last lines of a page also get their turn. */
function reveals() {
  marks = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-shown])').flatMap((el) => {
    const delay = ((Number(el.dataset.reveal) || 1) - 1) * 0.15;
    const at = el.classList.contains('g') ? first(el) : el; // a group fills the whole section: its first thing tells where it is
    const top = at.getBoundingClientRect().top;
    if (top > 0 && top < innerHeight * 0.88) { play(el, delay); return []; } // tall screen: already in the first window, where no scroll would ever start it
    return ScrollTrigger.create({ trigger: at, start: 'clamp(top 88%)', once: true, onEnter: () => play(el, delay) });
  });
}

/** Keyboard: a link that is not revealed yet shows the moment it gets focus. */
const onFocus = (e: FocusEvent) => {
  let el = (e.target as HTMLElement).closest<HTMLElement>('[data-reveal]');
  while (el) { play(el); el = el.parentElement?.closest<HTMLElement>('[data-reveal]') ?? null; }
  // Fast tabbing: a scroll that is still gliding swallows the browser's own jump to the new link. Then go there ourselves.
  const now = e.target as HTMLElement;
  if (now.matches(':focus-visible') && !now.closest('header, dialog, [role=dialog]')) setTimeout(() => {
    const r = now.getBoundingClientRect();
    if (document.activeElement === now && r.width > 1 && (r.bottom < 60 || r.top > innerHeight - 40)) lenis?.scrollTo(r.top + scrollY - innerHeight * 0.4, { immediate: true });
  }, 150);
};

/** "top 75%" → the scroll position where that edge of el meets that line of the window. */
function at(el: Element, mark: string) {
  const [edge, line] = mark.split(' '), r = el.getBoundingClientRect(), p = parseFloat(line);
  const part = (w: string) => (w === 'bottom' ? 1 : w === 'center' ? 0.5 : 0);
  return r.top + scrollY + r.height * part(edge) - innerHeight * (Number.isNaN(p) ? part(line) : p / 100);
}
/**
 * Nick, 25 Dec 2026: a scroll-driven moment runs a bit ahead of the scroll and is COMPLETE at about 85 to 90% of the way through its
 * section, so the visitor sees the finished picture. start / end as numbers; use them for every scrub:
 *   scrollTrigger: { trigger, ...span(trigger, 'top 75%', 'bottom 45%'), scrub: SCRUB }
 */
export const SCRUB = 0.5;
export function span(trigger: Element, start = 'top 75%', end = 'bottom 45%') {
  const range = () => {
    const vh = innerHeight, sec = trigger.closest('.sec') ?? trigger, s = sec.getBoundingClientRect(), t = trigger.getBoundingClientRect();
    const max = document.documentElement.scrollHeight - vh, top = s.top + scrollY, rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    if (top < vh * 0.5) return [0, Math.min(0.6 * s.height, max)]; // the first section of a page is already in the window: it plays while it scrolls away
    // the way through the section: from its first line in the window to the moment it stands under the header, or, taller than the window, to its end
    const from = top - vh, to = Math.max(top - 6 * rem, top + s.height - vh);
    const own = t.top + scrollY + Math.min(t.height, vh) / 2 - vh * 0.42; // and never later than the thing itself in the middle of the window
    const e = Math.min(at(trigger, end), from + 0.88 * (to - from), Math.max(own, at(trigger, start) + vh * 0.2), max);
    return [Math.max(0, Math.min(at(trigger, start), e - vh * 0.28)), e];
  };
  return { start: () => range()[0], end: () => Math.max(range()[1], range()[0] + 1), invalidateOnRefresh: false };
}

/** A moment the visitor drives by scrolling. Fill the timeline; it goes 0 to 100% with the scroll. Call after startMotion(). */
export function scrollMoment(trigger: Element, build: (tl: gsap.core.Timeline) => void, start = 'top 75%', end = 'bottom 45%') {
  if (!isOn() || !ctx) return;
  const make = () => build(gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger, ...span(trigger, start, end), scrub: SCRUB },
  }));
  // Called inside a gsap.matchMedia callback: that one owns the moment. ctx.add there would hand it the whole page, and turning
  // a tablet would then end every other moment too.
  if (gsap.core.context()) make(); else ctx.add(make);
}

/** First visit of a session: the door. The page is locked only until the door is up (label "open"), then it can be used. */
async function runIntro(tl: gsap.core.Timeline, cover: HTMLElement) {
  const root = document.documentElement;
  const rest = ([...document.body.children].filter((n) => n !== cover) as HTMLElement[]).filter((n) => !n.inert);
  rest.forEach((n) => (n.inert = true));
  try { sessionStorage.setItem('loader-seen', '1'); } catch { /* private mode: it just shows again */ }
  const skip = () => { tl.progress(1); };
  let done = false;
  const free = () => {
    if (done) return; done = true;
    cover.removeEventListener('click', skip); removeEventListener('keydown', skip);
    rest.forEach((n) => (n.inert = false));
    root.classList.remove('loading');
  };
  cover.addEventListener('click', skip); addEventListener('keydown', skip);
  tl.call(free, [], 'open');
  // Whatever happens, the visitor gets the page.
  const guard = setTimeout(() => { if (!done && !(window as any).__hold) { tl.progress(1); free(); } }, 7000);
  await new Promise<void>((r) => { const t = setInterval(() => { if (done) { clearInterval(t); clearTimeout(guard); r(); } }, 60); });
}

/**
 * Call once per page. `intro(cover)` builds the entrance: cover = the door on a first visit, null on later pages and visits.
 * It must have a label "open": the moment the page is free.
 */
export function startMotion(intro?: (cover: HTMLElement | null) => gsap.core.Timeline): { ready: Promise<void>; stop: () => void } {
  stopCurrent?.();
  (window as any).__motionReady = true;
  if (!isOn()) return { ready: Promise.resolve(), stop() {} };
  gsap.registerPlugin(ScrollTrigger, SplitText);
  let stopped = false;
  const myCtx = (ctx = gsap.context(() => {}));
  // Smooth scroll. One frame loop only (autoRaf); ScrollTrigger follows Lenis. No lagSmoothing(0): it makes the door skip.
  const myLenis = (lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: { offset: 0 }, stopInertiaOnNavigate: true }));
  myLenis.on('scroll', ScrollTrigger.update);

  const wide = matchMedia('(min-width: 1000px)'), turned = () => myCtx.add(() => onLayout(first));
  let first: gsap.core.Timeline | undefined;
  wide.addEventListener('change', turned);
  const run = async () => {
    const root = document.documentElement;
    const cover = root.classList.contains('loading') ? document.querySelector<HTMLElement>('[data-loader]') : null;
    if (cover) myLenis.stop();
    // Text needs its real font before it moves. Never wait longer than 0.8 s for it.
    await Promise.race([document.fonts.load('900 20px "Mona Sans"', 'Farbara šđčćž'), wait(800)]);
    try {
      if (intro) {
        let tl!: gsap.core.Timeline;
        myCtx.add(() => { tl = first = intro(cover); });
        if (cover) await runIntro(tl, cover);
      }
    } catch (e) { console.error('Entrance failed, page shown without it.', e); root.classList.remove('motion'); }
    if (stopped) return;
    root.classList.remove('loading');
    myLenis.start();
    document.addEventListener('focusin', onFocus);
    myCtx.add(() => { enter(); reveals(); });
    ScrollTrigger.refresh();
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    document.removeEventListener('focusin', onFocus); wide.removeEventListener('change', turned);
    myCtx.revert();
    myLenis.destroy();
    if (lenis === myLenis) { lenis = null; ctx = null; stopCurrent = null; }
  };
  stopCurrent = stop;
  return { ready: run(), stop };
}
