/* Section 2, the house (approved video 2-jedna-kuca.mp4): bricks rise from the soil to the roof, then the points light up in
 * building order. All of it follows the scroll and stops where the visitor stops.
 * Nick, 25 Dec 2026: the house comes in as a solid ground floor, grows in one calm move, and is complete, labels and button too, while it
 * stands whole in the window under the header. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './motion';

/* Desktop: the height of the house (0..1) at which its walls have passed the point, so no label ever points into the air. */
const AT: Record<string, number> = { iskop: .3, hidro: .35, suva: .46, fasada: .58, vrata: .64, boja: .71, stiropor: .77, oluci: .85 };
const ORDER_M = ['iskop', 'hidro', 'stiropor', 'fasada', 'oluci', 'suva', 'vrata', 'boja'];

/* The growing edge, in the photo's own units (1440 x 1080). Each column [right edge, how late it starts 0..1]. */
const COLS = [[96, 1], [180, .86], [262, .62], [338, .74], [424, .4], [506, .16], [590, .3], [676, .52], [760, 0], [846, .34], [930, .2], [1016, .44], [1098, .56], [1184, .7], [1290, .8], [1440, .96]];
/* What is always there: Earth left and right, footings and gravel between (tops, same units). */
const SOIL = COLS.map((_, i) => (i < 3 || i > 13 ? 756 : i === 3 || i === 13 ? 822 : 840));
const START = .478; // the ground floor: the house is this high when it comes into view
const BASE = 984, TOP = 98, COURSE = 36, TOOTH = 12;
const soft = (t: number) => t * t * (3 - 2 * t);
const X = (v: number) => `${+(v / 14.4).toFixed(2)}%`, Y = (v: number) => `${+(v / 10.8).toFixed(2)}%`;

/** Brick courses: every column adds one brick after another, its side is toothed like a wall still being built.
 *  p = height of the tallest column, 0..1. The others stay behind it and all close together at 1.
 *  soil = the earth is already there and the bricks grow out of it. */
export function edge(p: number, soil = false): string {
  if (p >= 1) return 'none';
  const tops = COLS.map(([, late], i) => {
    const h = p * (1 - late * 0.75 * (1 - p)) * (BASE - TOP) / COURSE, k = Math.floor(h);
    const y = BASE - (k + soft(h - k)) * COURSE; return soil ? Math.min(y, SOIL[i]) : y;
  });
  const pts = [`0% 100%`, `0% ${Y(tops[0])}`];
  for (let i = 0; i < COLS.length - 1; i++) {
    const a = tops[i], b = tops[i + 1], x = COLS[i][0], up = b < a, out: string[] = [];
    const k0 = Math.round((BASE - Math.max(a, b)) / COURSE), k1 = Math.ceil((BASE - Math.min(a, b)) / COURSE);
    for (let k = k0, side = 0; k < Math.max(k1, k0 + 1); k++) {
      const from = Math.min(Math.max(a, b), BASE - k * COURSE), to = Math.max(Math.min(a, b), BASE - (k + 1) * COURSE);
      if (!side || from - to > 9) side = k % 2 ? 1 : -1; // a course that has only just begun has no tooth yet: it would hang in the air as a hairline
      const s = X(x + side * TOOTH);
      out.push(`${s} ${Y(from)}`, `${s} ${Y(to)}`);
    }
    // The corners belong to the exact heights of both columns.
    out[0] = `${out[0].split(' ')[0]} ${Y(Math.max(a, b))}`; out[out.length - 1] = `${out[out.length - 1].split(' ')[0]} ${Y(Math.min(a, b))}`;
    pts.push(...(up ? out : out.reverse()));
  }
  pts.push(`100% ${Y(tops[tops.length - 1])}`, '100% 100%');
  return `polygon(${pts.join(',')})`;
}

export function house() {
  const root = document.querySelector<HTMLElement>('[data-house]'); if (!root) return;
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!, all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];
  const desk = matchMedia('(min-width:1000px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const row = (k: string) => q(`[data-k="${k}"]`), pt = (k: string) => q(`[data-pt="${k}"]`), line = (k: string) => q<SVGGElement>(`[data-line="${k}"]`);
  root.classList.add('js');

  // Label and point light each other.
  const hot = (k: string, on: boolean) => [row(k), pt(k), line(k)].forEach((e) => e.classList.toggle('hot', on));
  all('[data-k]').forEach((li) => {
    const k = li.dataset.k!;
    [li, pt(k)].forEach((e) => { e.addEventListener('pointerenter', () => hot(k, true)); e.addEventListener('pointerleave', () => hot(k, false)); });
    li.addEventListener('focusin', () => hot(k, true)); li.addEventListener('focusout', () => hot(k, false));
    li.querySelector('.tg')!.addEventListener('click', () => open(k));
    pt(k).addEventListener('click', () => (desk.matches ? li.querySelector<HTMLAnchorElement>('.nm')!.click() : open(k)));
  });

  // Phone: one row open. Layout changes once, then the rows glide from where they were (transform and clip only).
  function open(k: string) {
    const rows = all('[data-k]'), next = row(k), prev = rows.find((r) => r.classList.contains('open'));
    if (prev === next) return;
    const was = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
    gsap.killTweensOf(rows); gsap.set(rows, { clearProps: 'transform,clipPath,zIndex,overflow' });
    rows.forEach((r) => {
      const on = r === next; r.classList.toggle('open', on);
      r.querySelector('.tg')!.setAttribute('aria-expanded', String(on)); pt(r.dataset.k!).classList.toggle('on', on);
    });
    if (calm.matches || !document.documentElement.classList.contains('motion')) return;
    const t = { duration: 0.45, ease: 'power3.inOut' };
    if (prev) gsap.set(prev, { overflow: 'visible' }); // its blue fades under the rows that close the gap
    gsap.delayedCall(0.45, () => { if (prev && !prev.classList.contains('open')) prev.style.overflow = ''; });
    rows.forEach((r) => {
      const b = r.getBoundingClientRect(), dy = was.get(r)! - b.top;
      if (Math.abs(dy) > 0.5) gsap.fromTo(r, { y: dy }, { y: 0, ...t, clearProps: 'transform' });
      if (r !== next) return;
      const cut = b.height - rows.find((x) => x !== next)!.getBoundingClientRect().height;
      gsap.fromTo(r, { clipPath: `inset(0px 0px ${cut}px 0px)`, zIndex: 1 }, { clipPath: 'inset(0px 0px 0px 0px)', ...t, clearProps: 'clipPath,zIndex' });
      gsap.fromTo(r.querySelector('p'), { opacity: 0 }, { opacity: 1, duration: 0.35, delay: 0.15, ease: 'sine.out', clearProps: 'opacity' });
    });
  }

  const photo = q('[data-photo]'), frame = q('[data-frame]'), cat = q('.cat');
  const order = (all: string[]) => all.filter((k) => root.querySelector(`[data-k="${k}"]`));
  const clean = () => {
    photo.style.clipPath = ''; frame.style.cssText = '';
    gsap.set([...all('[data-pt]'), ...all('[data-k]'), q('[data-list]'), cat, ...root.querySelectorAll('[data-line] path')], { clearProps: 'opacity,transform,clipPath,strokeDasharray,strokeDashoffset' });
  };
  const follow = (onUpdate: () => void, onRefresh: () => void) => ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate, onRefresh, onToggle: onUpdate });
  // Each size has its own way of growing. Crossing over ends one and starts the other, at whatever point the page stands.
  if (document.documentElement.classList.contains('motion')) {
    gsap.registerPlugin(ScrollTrigger);
    let stop = desk.matches ? wide() : narrow();
    desk.addEventListener('change', () => { stop(); root.classList.remove('grow'); clean(); stop = desk.matches ? wide() : narrow(); });
  }

  /* Desktop. No timeline of its own: every frame is worked out from where the section stands, so nothing lags behind the page.
   * All numbers in design rem. t = top of the section in the window, V = height of the window. */
  function wide() {
    root!.classList.add('grow');
    // foot of the frame in the section when it comes in, whole height roof to labels at size 1, bottom of the lead, header
    const COMES = 75.4, WHOLE = 102.6, LEAD = 28, HEAD = 7.6, clamp = gsap.utils.clamp;
    const pts = gsap.timeline({ paused: true });
    order(Object.keys(AT)).forEach((k) => {
      const at = AT[k];
      pts.fromTo(pt(k), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.07, ease: 'power2.out' }, at)
        .fromTo(line(k).children, { strokeDasharray: '1000 1000', strokeDashoffset: -1000 }, { strokeDasharray: '1000 1000', strokeDashoffset: 0, duration: 0.07, ease: 'power1.inOut' }, at + 0.02) // 1000, not 1: GSAP rounds dash values to whole numbers
        .fromTo(row(k), { opacity: 0, pointerEvents: 'none' }, { opacity: 1, pointerEvents: 'auto', duration: 0.06, ease: 'none' }, at + 0.05);
    });
    const plan = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize), V = innerHeight / rem;
      const size = clamp(0.55, 0.8, (V - HEAD - 1) / WHOLE);
      frame.style.setProperty('--s', size.toFixed(4)); frame.style.setProperty('--c', (1 / size).toFixed(4));
      return { rem, from: V - COMES, to: V - WHOLE * size - 1.2 - LEAD }; // standing at the bottom edge > the lead has made room for the roof
    };
    let m = plan(), last = NaN;
    const draw = () => {
      const t = root!.getBoundingClientRect().top / m.rem; if (t === last) return; last = t;
      const p = START + (1 - START) * (m.from - t) / (m.from - m.to); // goes on below START: the labels in the soil
      photo.style.clipPath = edge(clamp(START, 1, p), true);
      pts.time(clamp(0, 1, p));
    };
    const again = () => { m = plan(); last = NaN; draw(); };
    const st = follow(draw, again);
    again();
    // Keyboard: a label that is not lit yet brings the visitor to the finished house.
    const show = (e: FocusEvent) => {
      if (!(e.target as Element).closest('[data-k],.cat') || root!.getBoundingClientRect().top / m.rem <= m.to) return;
      const y = scrollY + root!.getBoundingClientRect().top - (m.to - 1) * m.rem, l = getLenis(); if (l) l.scrollTo(y); else scrollTo(0, y);
    };
    root!.addEventListener('focusin', show);
    return () => { st.kill(); pts.kill(); root!.removeEventListener('focusin', show); };
  }

  /* Phone. The same: ground floor under the lead, then it stands on the bottom of the free window (above the call bar) and grows with
   * the page. Finished while headline, lead and house are all in the window. b = how far down the section the visitor sees, in design px. */
  function narrow() {
    root!.classList.add('grow');
    const unit = (a: number, c: number, v: number) => gsap.utils.clamp(0, 1, (v - a) / (c - a)), stick = q('.stick');
    const pts = gsap.timeline({ paused: true });
    order(ORDER_M).forEach((k, i) => pts.fromTo(pt(k), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, i));
    let u = 1, bar = 0, last = NaN;
    const draw = () => {
      const b = (innerHeight - bar - root!.getBoundingClientRect().top) / u; if (b === last) return; last = b;
      photo.style.clipPath = edge(START + (1 - START) * unit(452, 621, b), true);
      pts.progress(unit(470, 660, b));
    };
    const again = () => { u = parseFloat(getComputedStyle(document.documentElement).fontSize) / 10; bar = parseFloat(getComputedStyle(stick).bottom) || 0; last = NaN; draw(); };
    const st = follow(draw, again); again();
    return () => { st.kill(); pts.kill(); };
  }
}
