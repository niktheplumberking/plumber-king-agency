/* Guide "Koliko boje treba za sobu?".
 *  calc()    the calculator: reads the fields, says the litres, draws the room to scale, hands the sum to the enquiry form.
 *  list()    the shopping list with tick boxes, also for the enquiry form.
 *  Motion:   the measures are drawn (hero, steps), the wall gets its two coats  with the scroll, the two bars grow once. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './acc';
import { ready } from './site';
import { once } from './once';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';
import { room, EXAMPLE, type Dims } from '../components/vodic/room';

const on = () => document.documentElement.classList.contains('motion');
const wide = matchMedia('(min-width:1000px)');
const all = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/* ---------- numbers, the Serbian way ---------- */
const say = (n: number, d = 1) => String(Math.round(n * 10 ** d) / 10 ** d).replace('.', ',');
/** Never too little: up to the next tenth of a litre. */
const up = (n: number) => Math.ceil(n * 10 - 1e-6) / 10;
/** As the page says it: 6,5 litara, 2,4 litra, 1 litar, 0,1 litra. The last digit decides. Same rule in calc.ts. */
function litres(n: number) {
  const t = say(n), last = Number(t.slice(-1)), teen = Number.isInteger(n) && n % 100 > 10 && n % 100 < 15;
  return teen ? 'litara' : last === 1 && Number.isInteger(n) ? 'litar' : last > 0 && last < 5 ? 'litra' : 'litara';
}
const COATS = ['', 'jedan sloj', 'dva sloja', 'tri sloja', 'četiri sloja', 'pet slojeva'];

type Key = keyof Dims | 'n' | 'c';
type Vals = Record<Key, number>;
const LIM: Record<Key, [number, number, number]> = { l: [0.5, 30, 0.1], w: [0.5, 30, 0.1], h: [1, 10, 0.1], pw: [0, 10, 0.1], ph: [0, 10, 0.1], pn: [0, 20, 1], vw: [0, 10, 0.1], vh: [0, 10, 0.1], vn: [0, 20, 1], n: [1, 5, 1], c: [1, 30, 1] }; // min, max, step of the arrow keys
const WHOLE: Key[] = ['pn', 'vn', 'n'];

function calc(sec: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
  const keys = Object.keys(LIM) as Key[], input = Object.fromEntries(keys.map((k) => [k, q<HTMLInputElement>(`[data-f=${k}]`)])) as Record<Key, HTMLInputElement>;
  const art = q<SVGElement>('[data-art]'), dims = q<SVGElement>('[data-dims]'), err = q('[data-err]'), num = q('[data-num]'), big = num.parentElement!;
  let val: Vals = { ...EXAMPLE, n: 2, c: 10 };
  const now: Dims = { ...EXAMPLE };

  const parse = (s: string) => { const t = s.replace(/\s|m²?$/g, '').replace(',', '.'); return /^\d+\.?\d*$|^\.\d+$/.test(t) ? Number(t) : NaN; };
  const name = (k: Key) => input[k].labels![0].querySelector<HTMLElement>(wide.matches ? '.bd' : '.bm')!.textContent!;
  const wrong = (k: Key, v: number) => { const [a, b] = LIM[k]; return Number.isNaN(v) || (WHOLE.includes(k) && !Number.isInteger(v)) || v < a || v > b ? `${k === 'c' ? 'Izdašnost' : name(k)}: upišite broj od ${say(a)} do ${b}.` : ''; };
  const walls = (v: Vals) => 2 * (v.l + v.w) * v.h, holes = (v: Vals) => v.pw * v.ph * v.pn + v.vw * v.vh * v.vn;
  const need = (v: Vals) => ({ wall: up(((walls(v) - holes(v)) * v.n) / v.c), top: up((v.l * v.w * v.n) / v.c) });
  const line = () => { const r = need(val); return `Proračun: soba ${say(val.l, 2)} × ${say(val.w, 2)} m, visina ${say(val.h, 2)} m, prozori ${val.pn}${val.pn ? ` (${say(val.pw, 2)} × ${say(val.ph, 2)} m)` : ''}, vrata ${val.vn}${val.vn ? ` (${say(val.vw, 2)} × ${say(val.vh, 2)} m)` : ''}, slojeva ${val.n}, izdašnost ${say(val.c, 2)} m²/l. Zidovi ${say(r.wall)} ${litres(r.wall)}, plafon ${say(r.top)} ${litres(r.top)}.`; };

  const paint = () => {
    const r = room(now); art.innerHTML = r.art; dims.innerHTML = r.dims;
    (['l', 'w', 'h'] as const).forEach((k) => { const p = q(`[data-pill=${k}]`); p.style.left = `${r.pills[k][0] / 10}rem`; p.style.top = `${r.pills[k][1] / 10}rem`; });
  };
  const put = (s: string, t: string) => { const e = q(s); if (e.textContent !== t) e.textContent = t; };
  function show() {
    const r = need(val);
    put('[data-num]', say(r.wall)); put('[data-word]', litres(r.wall)); put('[data-top]', `${say(r.top)} l`); put('[data-top2]', `${say(r.top)} ${litres(r.top)}`); put('[data-coats]', `u ${COATS[val.n]}`);
    big.classList.toggle('long', say(r.wall).length > 4);
    (['l', 'w', 'h'] as const).forEach((k) => put(`[data-pill=${k}]`, `${say(val[k], 2)} m`));
    document.dispatchEvent(new CustomEvent('litri', { detail: r }));
    const to: Dims = { l: val.l, w: val.w, h: val.h, pw: val.pw, ph: val.ph, pn: val.pn, vw: val.vw, vh: val.vh, vn: val.vn };
    // the numbers of openings change at once, the sizes on one curve
    Object.assign(now, { pn: to.pn, vn: to.vn }); gsap.killTweensOf(now);
    if (on()) gsap.to(now, { ...to, duration: 0.6, ease: 'power2.inOut', onUpdate: paint }); else { Object.assign(now, to); paint(); }
  }
  /** While somebody is still typing ("3,") the message waits a moment and the last good result stays. */
  let wait = 0;
  function read(tell = false): boolean {
    clearTimeout(wait);
    const v = Object.fromEntries(keys.map((k) => [k, parse(input[k].value)])) as Vals;
    const bad = keys.filter((k) => wrong(k, v[k]));
    const text = bad.length ? wrong(bad[0], v[bad[0]]) : holes(v) >= walls(v) ? 'Prozori i vrata su veći od zidova. Proverite mere.' : '';
    const mark = () => { keys.forEach((k) => (bad.includes(k) ? input[k].setAttribute('aria-invalid', 'true') : input[k].removeAttribute('aria-invalid'))); if (err.textContent !== text) err.textContent = text; sec.classList.toggle('off', !!text); };
    if (text) { if (tell) mark(); else wait = window.setTimeout(mark, 800); return false; }
    mark(); val = v; show(); return true;
  }
  keys.forEach((k) => {
    const i = input[k];
    i.addEventListener('input', () => { read(); });
    i.addEventListener('blur', () => read(true));
    i.addEventListener('focus', () => i.select());
    i.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault(); const [a, b, s] = LIM[k], v = parse(i.value); if (Number.isNaN(v)) return;
      i.value = say(Math.min(b, Math.max(a, v + (e.key === 'ArrowUp' ? s : -s))), 2); read(true);
    });
  });
  sec.querySelector('form')!.addEventListener('submit', (e) => { e.preventDefault(); read(true); });
  // both "Pošaljite proračun" buttons of the page
  all('[data-send]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!read(true)) { sec.querySelector<HTMLInputElement>('[aria-invalid=true]')?.focus(); return; }
    addToAsk('boja-soba', line()); goToAsk();
  }));
  if (keys.some((k) => input[k].value !== input[k].defaultValue)) { read(true); } // the browser kept what was typed before
}

function list(sec: HTMLElement) {
  const boxes = all<HTMLInputElement>('input', sec), key = (b: HTMLInputElement) => b.value;
  document.addEventListener('litri', (e) => {
    const r = (e as CustomEvent).detail as { wall: number; top: number };
    for (const [k, t] of [['walls', `Boja za zidove, ${say(r.wall)} l`], ['top', `Boja za plafon, ${say(r.top)} l`]]) { const b = sec.querySelector<HTMLInputElement>(`[data-item=${k}]`)!; b.value = t; b.parentElement!.querySelector('[data-t]')!.textContent = t; }
  });
  sec.querySelector('[data-send-list]')!.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    const got = boxes.filter((b) => b.checked).map(key);
    addToAsk('spisak-soba', got.length ? `Treba mi: ${got.join('; ')}.` : ''); goToAsk();
  });
}

/** A link from another page to one answer (#izdasnost ...): its question opens. */
function target() {
  const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  const b = t && t.querySelector<HTMLButtonElement>('[data-acc] button[aria-expanded=false]');
  if (b && b.getClientRects().length && t.id !== 'sta-vam-treba') b.click();
}

/* ---------- motion ---------- */
/** Vertical strokes of a roller, one lane after the other, each from the bottom up. p = 0..1 of the way from x0 to the right edge. */
const LANES = 18, X0 = 14;
export function rolled(p: number): string {
  if (p >= 1) return 'none';
  const w = (100 - X0) / LANES, pts = ['0% 0%', '0% 100%', `${X0}% 100%`]; // left of X0 both pictures are the same
  const h = (i: number) => { const t = Math.min(1, Math.max(0, p * (LANES + 2.2) - i) / 3.2); return t * t * (3 - 2 * t); };
  for (let i = 0; i < LANES; i++) { const x = X0 + i * w, t = h(i), y = 100 - 100 * t, d = t > 0 && t < 1 ? 1.6 : 0, e = i % 2 ? d : -d; pts.push(`${x.toFixed(2)}% ${(y + e).toFixed(2)}%`, `${(x + w * 0.5).toFixed(2)}% ${(y - d).toFixed(2)}%`, `${(x + w + 0.05).toFixed(2)}% ${(y - e).toFixed(2)}%`); }
  pts.push('100% 100%', `${X0}% 100%`, `${X0}% 0%`);
  return `polygon(${pts.join(',')})`;
}
function wall(sec: HTMLElement) {
  const p = sec.querySelector<HTMLElement>('[data-paint]')!, d = { p: 0 };
  scrollMoment(sec, (tl) => {
    tl.fromTo(d, { p: 0 }, { p: 1, duration: 1, onUpdate: () => { p.style.clipPath = rolled(d.p); } }, 0)
      .fromTo(sec.querySelector('[data-c1]'), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.42)
      .fromTo(sec.querySelector('[data-c2]'), { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.82);
    p.style.clipPath = rolled(0);
  }, 'top 84%', wide.matches ? 'top 28%' : 'top 34%');
}
/** Two lengths that are compared: they grow once, on time, so they never stand at a wrong length. */
function bars(sec: HTMLElement) {
  const two = all('[data-bar]', sec), from = { clipPath: 'inset(0% 100% 0% 0% round 6px)' };
  gsap.set(two, from);
  once(two[0], 0.86, () => {
    // about one speed for both: the short one is there first
    two.forEach((e, i) => gsap.fromTo(e, from, { clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: i ? 1 : 0.5, ease: 'sine.inOut', clearProps: 'clipPath' }));
  });
}
/** Measuring lines open from their middle, where the number stands. */
function lines() {
  const hero = all<SVGElement>('[data-wide],[data-high]'); hero.forEach((e) => (e.dataset.drawn = '')); // from here on GSAP holds the start state
  const draw = (e: Element, high: boolean, delay = 0) => gsap.fromTo(e, { clipPath: high ? 'inset(50% 0% 50% 0%)' : 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, delay, ease: 'power2.inOut', clearProps: 'clipPath,visibility' });
  if (!document.documentElement.classList.contains('late')) hero.forEach((e) => draw(e, 'high' in e.dataset, 0.5));
  all<SVGElement>('[data-mw],[data-mh]').filter((e) => e.getClientRects().length).forEach((e) => {
    const high = 'mh' in e.dataset; gsap.set(e, { clipPath: high ? 'inset(50% 0% 50% 0%)' : 'inset(0% 50% 0% 50%)' });
    ScrollTrigger.create({ trigger: e, start: 'clamp(top 70%)', once: true, onEnter: () => draw(e, high) });
  });
  const b = document.querySelector('[data-bucket]');
  if (b) all('[data-ptr]', b).filter((e) => e.getClientRects().length).forEach((g, i) => {
    const [path, dot] = g.children; gsap.set(path, { strokeDasharray: '1000 1000', strokeDashoffset: 1000, attr: { pathLength: 1000 } }); gsap.set(dot, { opacity: 0 });
    ScrollTrigger.create({ trigger: g, start: 'top 80%', once: true, onEnter: () => { const at = i ? 0 : 0.35; gsap.to(dot, { opacity: 1, duration: 0.3, delay: at }); gsap.to(path, { strokeDashoffset: 0, duration: 0.7, delay: at, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }); } });
  });
}
function chain(sec: HTMLElement) {
  if (!wide.matches) return;
  const li = all('li', sec); gsap.set(li, { opacity: 0 });
  ScrollTrigger.create({ trigger: li[0].querySelector('b'), start: 'clamp(top 92%)', once: true, onEnter: () => {
    li.forEach((l, i) => { gsap.to(l, { opacity: 1, duration: 0.5, delay: i * 0.13, ease: 'sine.inOut', clearProps: 'opacity' }); const a = l.querySelector('svg'); if (a) gsap.fromTo(a, { x: -14 }, { x: 0, duration: 0.6, delay: i * 0.13, ease: 'power2.out', clearProps: 'transform' }); });
  } });
}

const one = (s: string) => document.querySelector<HTMLElement>(s);
const c = one('[data-calc]'), l = one('[data-list]'), w = one('#slojevi'), b = one('[data-bars]'), k = one('[data-chain]');
if (l) list(l);
if (c) calc(c);
ready.then(() => { target(); if (on()) lines(); });
ready.then(() => { if (!on()) return; if (w) wall(w); if (b) bars(b); if (k) chain(k); });
