/** How much paint (section 11): litres = (width x height - openings) x coats / coverage, from what the visitor types or drags.
 *  The wall is a drawing to scale. draw() is the only writer of the scene; it uses transform and clip-path only. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';
import { addToAsk, goToAsk } from './ask';

type Key = 'w' | 'h' | 'o' | 'n' | 'c';
type Vals = Record<Key, number>;
const sec = document.querySelector<HTMLElement>('#kalkulator')!;
const q = <T extends Element = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
const KEYS: Key[] = ['w', 'h', 'o', 'n', 'c'];
const input = Object.fromEntries(KEYS.map((k) => [k, q<HTMLInputElement>(`[data-f=${k}]`)])) as Record<Key, HTMLInputElement>;
const LIM: Record<Key, [number, number, number]> = { w: [0.5, 20, 0.1], h: [0.5, 10, 0.1], o: [0, 200, 0.1], n: [1, 6, 1], c: [1, 30, 1] }; // min, max, step
gsap.registerPlugin(CustomEase); CustomEase.create('io', '0.65,0,0.35,1');
const motion = () => document.documentElement.classList.contains('motion');

/* ---------- numbers, the Serbian way ---------- */
const round = (n: number, d = 1) => Math.round((n + 1e-9) * 10 ** d) / 10 ** d;
const show = (k: Key, v: number) => (k === 'n' || !v ? String(v) : k === 'c' ? String(round(v, 2)).replace('.', ',') : num(v));
/** At least one decimal, two when they were typed: 4 -> 4,0   3,55 -> 3,55 */
const num = (v: number) => { const r = round(v, 2); return (Number.isInteger(round(r * 10, 5)) ? r.toFixed(1) : r.toFixed(2)).replace('.', ','); };
function parse(s: string) {
  const t = s.replace(/\s|m²?$/g, '').replace(',', '.');
  return /^\d+\.?\d*$|^\.\d+$/.test(t) ? Number(t) : NaN;
}
/** 1 litar, 21 litar, 2 litra, 5 litara, 11 litara; with a decimal the last digit decides: 2,2 litra, 2,5 litara. Same rule in vodic.ts. */
function litres(l: number) {
  if (!Number.isInteger(l)) { const d = Number(String(l).slice(-1)); return `${String(l).replace('.', ',')} ${d < 5 ? 'litra' : 'litara'}`; }
  const a = l % 10, b = l % 100;
  return `${l} ${a === 1 && b !== 11 ? 'litar' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'litra' : 'litara'}`;
}
const coats = (n: number) => `${n} ${n === 1 ? 'sloj' : n < 5 ? 'sloja' : 'slojeva'}`;

/* ---------- state ---------- */
let val: Vals = { w: 4, h: 2.6, o: 1.6, n: 2, c: 8 }; // last good values
let bad: Partial<Record<Key, string>> = {};
let added = false;
const result = (v = val) => { const exact = ((v.w * v.h - v.o) * v.n) / v.c; const l = Math.max(0.1, round(exact)); return { l, same: Math.abs(exact - l) < 0.0005 }; };

function check(k: Key, v: number, all: Vals): string {
  const [min, max] = LIM[k];
  if (Number.isNaN(v)) return input[k].value.trim() ? 'Upišite broj' : k === 'o' ? 'Ako ih nema, upišite 0' : 'Upišite broj';
  if (k === 'n' && !Number.isInteger(v)) return 'Ceo broj, od 1 do 6';
  if (k === 'o') return v >= all.w * all.h ? `Zid ima samo ${num(all.w * all.h)} m²` : '';
  return v < min || v > max ? `Od ${String(min).replace('.', ',')} do ${max}${k === 'w' || k === 'h' ? ' m' : ''}` : '';
}
const line = () => `Proračun: zid ${num(val.w)} × ${num(val.h)} m, ${val.o ? `otvori ${num(val.o)} m²` : 'bez otvora'}, ${coats(val.n)}, oko ${litres(result().l)} boje.`;

/** Reads the fields. While somebody is still typing ("3,"), an error waits a moment and the last good result stays. */
let errT = 0;
function read(now = false) {
  clearTimeout(errT);
  const v = Object.fromEntries(KEYS.map((k) => [k, parse(input[k].value)])) as Vals;
  const ref = { ...v, w: check('w', v.w, v) ? val.w : v.w, h: check('h', v.h, v) ? val.h : v.h };
  const errs: typeof bad = {};
  KEYS.forEach((k) => { const e = check(k, v[k], ref); if (e) errs[k] = e; });
  KEYS.forEach((k) => (input[k].parentElement!.dataset.v = input[k].value));
  if (Object.keys(errs).length) {
    const tell = () => { bad = errs; errors(); };
    if (now) tell(); else errT = window.setTimeout(tell, 700);
    return false;
  }
  bad = {}; errors(); set(v); return true;
}
function errors() {
  KEYS.forEach((k) => {
    const e = sec.querySelector<HTMLElement>(`#calc-e-${k}`)!, t = bad[k] || '';
    if (e.textContent !== t) e.textContent = t;
    if (t) input[k].setAttribute('aria-invalid', 'true'); else input[k].removeAttribute('aria-invalid');
  });
  words();
}

/* ---------- words on the wall ---------- */
const numEl = q('[data-num]'), fo = q('[data-formula]'), grip = q('[data-grip]');
let numW = 0;
function words() {
  const ok = !Object.keys(bad).length, r = result();
  const a = ok ? litres(r.l) : '? litara';
  const [f1, f2] = [`(${num(val.w)} × ${num(val.h)}${val.o ? ` − ${num(val.o)}` : ''})`, `× ${val.n} ÷ ${show('c', val.c)} ${r.same ? '=' : '≈'} ${String(r.l).replace('.', ',')}`];
  if (numEl.textContent !== a) { numEl.textContent = a; numW = 0; }
  const b = ok ? `<span>${f1}</span> <span>${f2}</span>` : '<span>Ispravite polje</span> <span>označeno crvenom bojom.</span>';
  if (fo.innerHTML !== b) fo.innerHTML = b;
  grip.setAttribute('aria-valuenow', String(val.w)); grip.setAttribute('aria-valuetext', `širina ${num(val.w)} m, visina ${num(val.h)} m`);
}

/* ---------- the drawing ---------- */
const el = { rt: q('[data-rt]'), rl: q('[data-rl]'), frame: q('[data-frame]'), wall: q('[data-wall]'), fit: q('[data-fit]'), door: q('[data-door]'), res: q('[data-res]'), r2: q('[data-r2]'), who: q('[data-who]') };
const rtS = el.rt.querySelector('svg')!, rlS = el.rl.querySelector('svg')!, numP = numEl.parentElement!;
const wide = matchMedia('(min-width:1000px)');
const cur = { w: 4, h: 2.6, d: 1 }; // what is drawn now; d = door there or not
/** The biggest wall that fits the frame, in design px. Very long or very narrow walls stop at a shape where the words still fit;
 *  the rulers keep telling the true metres. */
function box(w: number, h: number) {
  const [W0, H0] = wide.matches ? [840, 546] : [312, 202.8];
  const r = gsap.utils.clamp(1.1, wide.matches ? 2.4 : 2, w / h);
  return r > W0 / H0 ? { W: W0, H: W0 / r, W0, H0 } : { W: H0 * r, H: H0, W0, H0 };
}
const R = (n: number) => `${(n / 10).toFixed(3)}rem`;
function draw() {
  const d = wide.matches, { W, H, W0, H0 } = box(cur.w, cur.h), k = H / H0, dx = W0 - W, dy = H0 - H, unit = W0 / 4;
  el.wall.style.clipPath = el.frame.style.clipPath = `inset(${R(dy)} ${R(dx)} 0 0)`;
  el.fit.style.transform = `scale(${W / W0},${k})`;
  el.rt.style.clipPath = `inset(0 ${R(dx)} 0 -.1rem)`; el.rt.style.transform = `translateY(${R(dy)})`; rtS.style.transform = `scaleX(${W / cur.w / unit})`;
  el.rl.style.clipPath = `inset(${R(dy - 1)} 0 -.1rem 0)`; rlS.style.transform = `translateY(${R(dy)}) scaleY(${H / cur.h / unit})`;
  const doorR = d ? 26 : 9.5, doorW = d ? 198 : 74;
  el.door.style.transform = `translateX(${R(doorR * (1 - k) - dx)}) scale(${k})`; el.door.style.opacity = String(cur.d);
  el.who.style.transform = `translateX(${R(-dx)}) scale(${k})`;
  grip.style.transform = `translateX(${R(-dx)})`;
  // Words: the number gets smaller only when it would leave the painted part or come closer than 1.6rem to the door.
  if (!numW) numW = (numEl.offsetWidth / parseFloat(getComputedStyle(document.documentElement).fontSize)) * 10;
  const x = d ? 50 : 12, room = Math.min(W * 0.655, cur.d > 0.5 ? W - (doorR + doorW) * k - (d ? 24 : 14) : W) - x + (d ? 8 : -2), full = d ? 134 : 46;
  const s = Math.min(1, room / numW, d ? 0.3 + 0.7 * k : 0.25 + 0.75 * k);
  const block = (d ? 236 : 146) - full * (1 - s), block0 = d ? 236 : 146;
  const y = Math.max(d ? 14 : 8, ((H - block) * (d ? 90 : 18)) / (H0 - block0));
  el.res.style.transform = `translate(${R(x)},${R(dy + y)})`;
  numP.style.transform = `scale(${s})`; el.r2.style.transform = `translateY(${R(-full * (1 - s))})`;
}

/* ---------- movement ---------- */
let live = false, wetTl: gsap.core.Timeline | null = null, again = false, wetT = 0, sayT = 0;
/** Moves the wall to the new size: at once while dragging, otherwise one smooth move. */
function set(v: Vals, quick = false) {
  const same = KEYS.every((k) => v[k] === val[k]); val = v; words();
  if (same) return;
  if (added) addToAsk('boja', line());
  const to = { w: v.w, h: v.h, d: v.o ? 1 : 0 };
  gsap.killTweensOf(cur);
  if (quick || !motion()) { Object.assign(cur, to); draw(); }
  else gsap.to(cur, { ...to, duration: 0.7, ease: 'io', onUpdate: draw });
  clearTimeout(wetT); wetT = window.setTimeout(coat, quick ? 300 : 750);
  clearTimeout(sayT); sayT = window.setTimeout(() => { q('[data-calc-live]').textContent = Object.keys(bad).length ? '' : `Treba vam oko ${litres(result().l)} boje.`; }, 900);
  q('[data-calc-say]').textContent = '';
}
/** The painter leans with the roller, once per pass. */
const sway = (tl: gsap.core.Timeline, at: number, n: number, t = 0.5) => {
  const m = q('[data-painter]'); let r = 0;
  for (let i = 0; i < n; i++) { const a = i % 2 ? 0.9 : -2.4; tl.fromTo(m, { rotation: r }, { rotation: a, duration: t, ease: 'sine.inOut', immediateRender: false }, at + i * t); r = a; }
  tl.fromTo(m, { rotation: r }, { rotation: 0, duration: t + 0.05, ease: 'sine.inOut', immediateRender: false }, at + n * t);
};
const pics = (c: string) => sec.querySelectorAll<HTMLElement>(`.${c} .pic`);
/** New numbers: a wet coat is rolled over the paint and dries. The old paint stays under it, so the words are always readable. */
function coat() {
  if (!live || !motion() || drag) return;
  if (wetTl?.isActive()) { again = true; return; }
  again = false;
  wetTl = gsap.timeline({ onComplete: () => { if (again) coat(); } })
    .set(q('.wet'), { opacity: 1 })
    .fromTo(pics('wet'), { xPercent: -101 }, { xPercent: 0, duration: 0.85, ease: 'io', stagger: 0.11 }, 0)
    .to(q('.wet'), { opacity: 0, duration: 0.9, ease: 'sine.inOut' }, 1.35);
  sway(wetTl, 0.05, 2);
}

/* ---------- hands ---------- */
const put = (k: Key, v: number) => { input[k].value = show(k, v); input[k].parentElement!.dataset.v = input[k].value; };
function step(k: Key, dir: number) {
  const [min, max, s] = LIM[k], now = parse(input[k].value), top = k === 'o' ? round(val.w * val.h - 0.1) : max;
  put(k, gsap.utils.clamp(min, Math.max(min, top), round((Number.isNaN(now) ? val[k] : now) + dir * s, 2))); read(true);
}
KEYS.forEach((k) => {
  const i = input[k];
  i.addEventListener('input', () => read());
  i.addEventListener('focus', () => i.select());
  i.addEventListener('blur', () => { const v = parse(i.value); if (!Number.isNaN(v)) put(k, v); read(true); });
  i.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); step(k, e.key === 'ArrowUp' ? 1 : -1); }
    if (e.key === 'Enter') i.blur();
  });
});
sec.querySelectorAll<HTMLElement>('[data-step]').forEach((b) => b.addEventListener('click', () => { const [k, d] = b.dataset.step!.split(','); step(k as Key, Number(d)); }));

/** New wall size from the corner: at least 1 x 1,5 m and never smaller than its doors and windows (smaller walls can be typed). */
function size(w: number, h: number, quick: boolean) {
  const lim = (k: 'w' | 'h', low: number, v: number, other: number) => gsap.utils.clamp(Math.min(val[k], Math.max(low, Math.floor((val.o / other) * 10 + 1) / 10)), LIM[k][1], round(v));
  const nh = lim('h', 1.5, h, val.w), nw = lim('w', 1, w, nh);
  put('w', nw); put('h', nh);
  KEYS.forEach((k) => { if (bad[k]) put(k, val[k]); });
  clearTimeout(errT); bad = {}; errors(); set({ ...val, w: nw, h: nh }, quick);
}
let drag: { x: number; y: number; w: number; h: number; px: number; room: number; rem: number } | null = null;
grip.addEventListener('pointerdown', (e) => {
  if (e.button) return; e.preventDefault(); grip.focus({ preventScroll: true }); grip.setPointerCapture(e.pointerId);
  const { W, W0 } = box(val.w, val.h); grip.classList.add('on');
  drag = { x: e.clientX, y: e.clientY, w: val.w, h: val.h, px: W / val.w, room: W0 - W, rem: el.wall.getBoundingClientRect().width / W0 };
});
grip.addEventListener('pointermove', (e) => {
  if (!drag) return;
  // Inside the frame the corner stays under the hand; past it the wall gets longer in the drawing's scale, 1 m = 100 px.
  const x = (e.clientX - drag.x) / drag.rem, y = (e.clientY - drag.y) / drag.rem;
  size(drag.w + Math.min(x, drag.room) / drag.px + Math.max(0, x - drag.room) / 100, drag.h - y / 100, true);
});
const drop = () => { if (!drag) return; drag = null; grip.classList.remove('on'); clearTimeout(wetT); wetT = window.setTimeout(coat, 200); };
grip.addEventListener('pointerup', drop); grip.addEventListener('pointercancel', drop); grip.addEventListener('lostpointercapture', drop);
grip.addEventListener('keydown', (e) => {
  const s = e.shiftKey ? 0.5 : 0.1, m = ({ ArrowRight: [s, 0], ArrowLeft: [-s, 0], ArrowUp: [0, s], ArrowDown: [0, -s] } as Record<string, number[]>)[e.key];
  if (!m) return; e.preventDefault(); size(val.w + m[0], val.h + m[1], false);
});

/* ---------- to the enquiry ---------- */
const send = () => {
  if (!read(true)) { input[KEYS.find((k) => bad[k])!].focus(); return false; }
  addToAsk('boja', line()); added = true; return true;
};
q('[data-calc-send]').addEventListener('click', () => { if (send()) goToAsk(); });
q('[data-calc-add]').addEventListener('click', () => { if (send()) q('[data-calc-say]').textContent = 'Dodato. Proračun smo upisali u upit na dnu stranice.'; });

/* ---------- start ---------- */
wide.addEventListener('change', () => { numW = 0; draw(); });
document.fonts?.ready.then(() => {
  if (!motion()) { live = true; return; }
  sec.classList.add('live');
  let started = false;
  // Rebuilt when the window crosses 1000 px. Once started, a rebuild shows the painted wall.
  gsap.matchMedia().add({ wide: '(min-width:1000px)', phone: '(max-width:999.98px)' }, () => {
    if (started) return;
    // Starts as the wall comes in and takes 0.9 s, so it is painted by the time it stands in the middle of the window.
    const tl = gsap.timeline({ paused: true, onComplete: () => { live = true; } });
    tl.fromTo(pics('base'), { xPercent: -101 }, { xPercent: 0, duration: 0.6, ease: 'io', stagger: 0.075, immediateRender: true }, 0)
      .fromTo(el.res, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'sine.inOut', immediateRender: true }, 0.4);
    sway(tl, 0, 2, 0.36);
    ScrollTrigger.create({ trigger: el.wall, start: 'clamp(top 85%)', once: true, onEnter: () => { started = true; tl.play(); } });
    return () => { if (started) live = true; };
  });
});
