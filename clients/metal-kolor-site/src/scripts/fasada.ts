/* /materijal-za-fasadu/ : 1) strips of material laid under the words, 2) a closed wall pulled apart into its layers (both follow the scroll),
 * 3) the sentence that turns three measures into square metres and a list for the enquiry. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const motion = () => document.documentElement.classList.contains('motion');
const seen = (e: Element) => e.getClientRects().length > 0;
const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);

/* ---------- 1 the strips, in working order. The plug is pushed in from the side, it is not unrolled. ---------- */
ready.then(() => {
  const sec = document.querySelector('[data-strips]')!, list = [...sec.querySelectorAll<HTMLElement>('[data-strip]')].filter(seen);
  scrollMoment(sec.querySelector('.mat [data-strip]')!, (tl) => list.forEach((s, i) => {
    if (s.dataset.strip === 'plug') tl.fromTo(s, { x: () => -s.getBoundingClientRect().width * 0.42 - Math.max(0, wide.matches ? innerWidth / 2 - 72 * rem() : 0) }, { x: 0, duration: 1.4, ease: 'power1.out' }, i * 0.8);
    else tl.fromTo(s, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power1.inOut' }, i * 0.8);
  }), 'top 82%', matchMedia('(min-width:1000px)').matches ? '+=62%' : '+=75%');
});

/* ---------- 2 the wall. At 0 every layer lies on the brick, at 1 they stand as in the design. ---------- */
ready.then(() => {
  const ex = document.querySelector<HTMLElement>('[data-ex]')!, ly = [...ex.querySelectorAll<HTMLElement>('[data-ly]')], st = [...document.querySelectorAll<HTMLElement>('[data-step]')];
  const at = [0, 0, 1, 2, 4, 5, 6], wide = matchMedia('(min-width:1000px)').matches;
  const [vx, vy] = wide ? [13.2, 1.29] : [0.64, 10.2]; // from one layer to the next, in rem (measured on the picture)
  scrollMoment(ex, (tl) => {
    tl.fromTo(ly[0], { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.5); // the shadow on the floor
    ly.slice(1).forEach((l, i) => { const n = at[i + 1]; if (n) tl.fromTo(l, { x: () => -n * vx * 0.9 * rem(), y: () => -n * vy * 0.9 * rem() }, { x: 0, y: 0, duration: 1, ease: 'sine.inOut' }, 0); });
    st.forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.35 + i * 0.075));
  }, wide ? 'top 70%' : 'top 62%', wide ? 'bottom 96%' : 'bottom 88%');
});

/* the pins on the yard photo drop once */
ready.then(() => {
  if (!motion()) return;
  document.querySelectorAll<HTMLElement>('[data-pin]').forEach((p) => {
    gsap.fromTo(p, { clipPath: 'inset(0% -2rem 100% -2rem)' }, { clipPath: 'inset(0% -2rem -10% -2rem)', duration: 1, ease: 'power2.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: p, start: 'top 72%', once: true } });
  });
});

/* ---------- 3 square metres ---------- */
type K = 'h' | 'l' | 'o';
const kv = document.querySelector<HTMLElement>('[data-kv]')!, q = <T extends HTMLElement = HTMLElement>(s: string) => kv.querySelector<T>(s)!;
const inp = { h: q<HTMLInputElement>('[data-in-kv=h]'), l: q<HTMLInputElement>('[data-in-kv=l]'), o: q<HTMLInputElement>('[data-in-kv=o]') };
const KEYS: K[] = ['h', 'l', 'o'], LIM = { h: [1, 20], l: [1, 200], o: [0, 3999] } as Record<K, number[]>;
const big = q('[data-kbig]'), nEl = q('[data-n]'), uEl = q('[data-u]'), fo = q('[data-fo]'), wide = matchMedia('(min-width:1000px)');
let val: Record<K, number> = { h: 6, l: 18, o: 12 }, added = false;
const r1 = (n: number) => Math.round((n + 1e-9) * 10) / 10, r2 = (n: number) => Math.round((n + 1e-9) * 100) / 100, txt = (n: number) => String(r2(n)).replace('.', ','); // measures keep two decimals, only the result has one
const parse = (s: string) => { const t = s.trim().replace(/\s|m²?$/g, '').replace(',', '.'); return /^\d+\.?\d*$|^\.\d+$/.test(t) ? r2(Number(t)) : NaN; };
const area = (v = val) => r1(v.h * v.l - v.o);
const cur = { a: 96 };

/** The number keeps its foot on the list: long numbers get smaller, the sum above the "m" goes along. */
function fit() {
  const R = rem();
  nEl.style.transform = big.style.transform = fo.style.transform = '';
  if (wide.matches) {
    const k = Math.min(1, (129.5 * R) / big.offsetWidth), f = Math.min(1, (34.5 * R * k) / fo.offsetWidth);
    const m = uEl.offsetLeft + 0.2295 * parseFloat(getComputedStyle(uEl).fontSize); // left edge of the m, after its space
    big.style.transform = k < 1 ? `scale(${k})` : '';
    fo.style.transform = `translate(${(6.5 * R + m * k - 64.9 * R).toFixed(1)}px,${(21.4 * R * (1 - k)).toFixed(1)}px) scale(${f})`;
  } else {
    const k = Math.min(1, (26.4 * R) / nEl.offsetWidth); nEl.style.transform = k < 1 ? `scale(${k})` : '';
    fo.style.transform = `scale(${Math.min(1, (9.2 * R) / fo.offsetWidth)})`;
  }
}
function paint() { const t = Number.isInteger(area()) ? String(Math.round(cur.a)) : txt(r1(cur.a)); nEl.textContent = t; kv.querySelectorAll('[data-a]').forEach((a) => (a.textContent = t)); fit(); }
const line = () => `Spisak za fasadu: zid ${txt(val.h)} × ${txt(val.l)} m, prozori i vrata ${txt(val.o)} m², ukupno ${txt(area())} m². ${[...kv.querySelectorAll('.list h3')].map((h) => h.textContent).join(', ')}.`;
let say = 0;
function set(v: typeof val) {
  if (KEYS.every((k) => v[k] === val[k])) return; val = v;
  fo.innerHTML = `${txt(v.h)} × ${txt(v.l)} <br class="bm">− ${txt(v.o)}`;
  gsap.killTweensOf(cur);
  if (motion()) gsap.to(cur, { a: area(), duration: 0.6, ease: 'power2.inOut', onUpdate: paint, onComplete: paint }); else { cur.a = area(); paint(); }
  if (added) addToAsk('fasada', line());
  clearTimeout(say); say = window.setTimeout(() => { q('[data-kv-live]').textContent = `${txt(area())} m²`; }, 900);
}
/** The number and its unit stay centred together: the field starts where the hidden copy starts. */
const lay = (k: K) => {
  const i = inp[k], b = i.parentElement!; b.dataset.v = i.value || ' ';
  const u = b.querySelector('i')!, cs = getComputedStyle(b, '::before').width; i.style.setProperty('--x', `${u.offsetLeft - parseFloat(cs) - 0.24 * parseFloat(getComputedStyle(b).fontSize)}px`);
};
const ok = (k: K, n: number, v: typeof val) => !Number.isNaN(n) && n >= LIM[k][0] && n <= LIM[k][1] && (k !== 'o' || r1(v.h * v.l - n) > 0);
/** A number that cannot be is never swapped for another one: the last finished sum stays, the field turns red and a line says what is possible. While typing it waits a moment. */
const err = q('[data-err]'); let late = 0, kept = val; // kept = the last finished sum: on the way to 25 there was a 2, that is not a result
function read(now = true) {
  clearTimeout(late);
  const v = { h: parse(inp.h.value), l: parse(inp.l.value), o: parse(inp.o.value) }, wall = { h: ok('h', v.h, val) ? v.h : val.h, l: ok('l', v.l, val) ? v.l : val.l, o: 0 };
  const bad = KEYS.filter((k) => !ok(k, v[k], wall)); KEYS.forEach(lay);
  const tell = () => {
    if (bad.length) set(kept);
    KEYS.forEach((k) => { const b = bad.includes(k); inp[k].parentElement!.classList.toggle('no', b); if (b) inp[k].setAttribute('aria-invalid', 'true'); else inp[k].removeAttribute('aria-invalid'); });
    const k = bad[0], t = !k ? '' : k === 'o' ? `Prozori i vrata: manje od ${txt(wall.h * wall.l)} m²` : `${k === 'h' ? 'Visina' : 'Dužina'} zida: od ${LIM[k][0]} do ${LIM[k][1]} m`; if (err.textContent !== t) err.textContent = t;
  };
  if (now || !bad.length) tell(); else late = window.setTimeout(tell, 700);
  if (!bad.length) { set(v); if (now) kept = v; } return bad[0];
}
/** Leaving a field: the number in its tidy form. */
const tidy = (k: K) => { const n = parse(inp[k].value); if (!Number.isNaN(n)) inp[k].value = txt(n); read(); };
KEYS.forEach((k) => {
  const i = inp[k];
  i.addEventListener('input', () => read(false)); i.addEventListener('focus', () => i.select()); i.addEventListener('blur', () => tidy(k));
  i.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') i.blur();
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault(); const n = (parse(i.value) || 0) + (e.key === 'ArrowUp' ? 1 : -1) * (k === 'h' ? 0.5 : 1); i.value = txt(Math.min(LIM[k][1], Math.max(LIM[k][0], n))); tidy(k);
  });
});
q('[data-kv-send]').addEventListener('click', () => { KEYS.forEach(tidy); const bad = read(); if (bad) { inp[bad].focus(); return; } added = true; addToAsk('fasada', line()); goToAsk(); });
const place = () => { KEYS.forEach(lay); fit(); };
read(); // the browser may bring back what was typed before
document.fonts.ready.then(place); wide.addEventListener('change', place); addEventListener('resize', place);
