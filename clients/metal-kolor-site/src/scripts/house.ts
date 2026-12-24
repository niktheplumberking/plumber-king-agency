/* Section 2, the house (approved video 2-jedna-kuca.mp4): bricks rise from the soil to the roof, then the points light up in
 * building order. All of it follows the scroll and stops where the visitor stops. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { getLenis, scrollMoment } from './motion';

const ORDER_D = ['iskop', 'hidro', 'stiropor', 'fasada', 'suva', 'vrata', 'oluci', 'boja'];
const ORDER_M = ['iskop', 'hidro', 'stiropor', 'fasada', 'oluci', 'suva', 'vrata', 'boja'];

/* The growing edge, in the photo's own units (1440 x 1080). Each column [right edge, how late it starts 0..1]. */
const COLS = [[96, 1], [180, .86], [262, .62], [338, .74], [424, .4], [506, .16], [590, .3], [676, .52], [760, 0], [846, .34], [930, .2], [1016, .44], [1098, .56], [1184, .7], [1290, .8], [1440, .96]];
const BASE = 984, TOP = 98, COURSE = 36, TOOTH = 12;
const soft = (t: number) => t * t * (3 - 2 * t);
const X = (v: number) => `${+(v / 14.4).toFixed(2)}%`, Y = (v: number) => `${+(v / 10.8).toFixed(2)}%`;

/** Brick courses: every column adds one brick after another, its side is toothed like a wall still being built.
 *  p = height of the tallest column, 0..1. The others stay behind it and all close together at 1. */
export function edge(p: number): string {
  if (p >= 1) return 'none';
  const tops = COLS.map(([, late]) => {
    const h = p * (1 - late * 0.75 * (1 - p)) * (BASE - TOP) / COURSE, k = Math.floor(h);
    return BASE - (k + soft(h - k)) * COURSE;
  });
  const pts = [`0% 100%`, `0% ${Y(tops[0])}`];
  for (let i = 0; i < COLS.length - 1; i++) {
    const a = tops[i], b = tops[i + 1], x = COLS[i][0], up = b < a, out: string[] = [];
    const k0 = Math.round((BASE - Math.max(a, b)) / COURSE), k1 = Math.ceil((BASE - Math.min(a, b)) / COURSE);
    for (let k = k0; k < Math.max(k1, k0 + 1); k++) {
      const s = X(x + (k % 2 ? TOOTH : -TOOTH));
      out.push(`${s} ${Y(Math.min(Math.max(a, b), BASE - k * COURSE))}`, `${s} ${Y(Math.max(Math.min(a, b), BASE - (k + 1) * COURSE))}`);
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
  const order = (desk.matches ? ORDER_D : ORDER_M).filter((k) => root.querySelector(`[data-k="${k}"]`));
  const clean = () => {
    photo.style.clipPath = ''; frame.style.cssText = '';
    gsap.set([...all('[data-pt]'), ...all('[data-k]'), q('[data-list]'), cat, ...root.querySelectorAll('[data-line] path')], { clearProps: 'opacity,transform,clipPath,strokeDasharray,strokeDashoffset' });
  };
  if (document.documentElement.classList.contains('motion')) { if (desk.matches) wide(); else ready.then(narrow); }

  /* Desktop. No timeline of its own: every frame is worked out from where the section stands, so nothing lags behind the page.
   * All numbers in design px. t = top of the section in the window, V = height of the window. */
  function wide() {
    gsap.registerPlugin(ScrollTrigger); root!.classList.add('grow');
    const FULL = 900, FOOT = 1316, LEAD = 360, HEAD = 95, lerp = gsap.utils.interpolate, unit = (a: number, b: number, v: number) => gsap.utils.clamp(0, 1, (v - a) / (b - a));
    const pts = gsap.timeline({ paused: true });
    order.forEach((k, i) => {
      pts.fromTo(pt(k), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, i)
        .fromTo(line(k).children, { strokeDasharray: '1 1', strokeDashoffset: -1 }, { strokeDasharray: '1 1', strokeDashoffset: 0, duration: 1.2, ease: 'power1.inOut' }, i + 0.4)
        .fromTo(row(k), { opacity: 0, pointerEvents: 'none' }, { opacity: 1, pointerEvents: 'auto', duration: 1, ease: 'none' }, i + 1.2);
    });
    const plan = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) / 10, V = innerHeight / rem;
      const fit = gsap.utils.clamp(0.5, 1, (V - HEAD) / FULL);   // the whole house between the header and the window's bottom edge
      const closed = V - LEAD - FULL * fit, near = closed - 190; // roof closed (the lead just made room for it); from `near` on the house comes closer
      return { rem, V, fit, closed, near, home: Math.min(V - FOOT, near - 110) };
    };
    let m = plan(), last = NaN;
    const draw = () => {
      const t = root!.getBoundingClientRect().top / m.rem; if (t === last) return; last = t;
      photo.style.clipPath = edge(unit(m.V - 430, m.closed, t));
      const s = lerp(m.fit, 1, soft(unit(m.near, m.home, t)));
      frame.style.setProperty('--s', s.toFixed(4)); frame.style.setProperty('--c', (Math.min(1, s + 0.25) / s).toFixed(4)); frame.style.setProperty('--e', String(Math.min(1, (1 - s) * 20)));
      pts.progress(unit(m.closed + 40, m.near, t));
      const b = Math.min(m.V - 1370, m.near); cat.style.opacity = String(unit(b, b - 60, t));
    };
    const again = () => { m = plan(); last = NaN; draw(); };
    const st = ScrollTrigger.create({ trigger: root!, start: 'top bottom', end: 'bottom top', onUpdate: draw, onRefresh: again, onToggle: draw });
    again();
    // Keyboard: a label that is not lit yet brings the visitor to the finished house.
    const show = (e: FocusEvent) => {
      if (!(e.target as Element).closest('[data-k]') || root!.getBoundingClientRect().top / m.rem <= m.near + 1) return;
      const y = scrollY + root!.getBoundingClientRect().top - m.near * m.rem, l = getLenis(); if (l) l.scrollTo(y); else scrollTo(0, y);
    };
    root!.addEventListener('focusin', show);
    desk.addEventListener('change', () => { st.kill(); pts.kill(); root!.removeEventListener('focusin', show); root!.classList.remove('grow'); clean(); }, { once: true });
  }

  /* Phone: the house has its place under the text, the soil is the first thing that comes into the window. */
  function narrow() {
    if (desk.matches) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    scrollMoment(root!, (tl) => {
      const s = { p: 0 }, paint = () => { photo.style.clipPath = edge(s.p); };
      tl.fromTo(s, { p: 0 }, { p: 1, duration: 1, onUpdate: paint, immediateRender: true }, 0); paint();
      const step = 0.09, from = 0.96, end = from + order.length * step;
      order.forEach((k, i) => tl.fromTo(pt(k), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, from + i * step));
      // The white list grows upwards at the pace of the points.
      tl.fromTo(q('[data-list]'), { clipPath: 'inset(100% 0% 0% 0% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', duration: end - from }, from)
        .fromTo(cat, { opacity: 0 }, { opacity: 1, duration: 0.15 }, end - 0.05);
      // Built once, it stays built: scrolling back up never takes the house or its links away.
      tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); clean(); });
      desk.addEventListener('change', () => { tl.scrollTrigger?.kill(); tl.kill(); clean(); }, { once: true });
    }, `top+=${65 * rem} bottom`, `top+=${104 * rem} bottom`);
  }
}
