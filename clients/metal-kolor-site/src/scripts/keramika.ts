/** Keramika: how many tiles (floor drawn to scale), pick a pattern (the wall is laid again), lines from the wall to the names. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { stay } from './katalog-stay';
import { addToAsk, goToAsk } from './ask';
import { scrollMoment } from './motion';
import './katalog-ask';
const moves = () => document.documentElement.classList.contains('motion');
const shown = (e: Element) => e.getClientRects().length > 0;

/* ---------- 2. how many tiles ---------- */
{
  const sec = document.querySelector<HTMLElement>('[data-tiles]')!, q = <T extends HTMLElement = HTMLElement>(s: string) => sec.querySelector<T>(s)!;
  const inp = { l: q<HTMLInputElement>('[data-f=l]'), w: q<HTMLInputElement>('[data-f=w]') }, res = q<HTMLSelectElement>('[data-f=r]'), err = q('#pl-e'), total = q('[data-total]'), say = q('[data-say]');
  const MIN = 0.5, MAX = 20, show = (n: number) => String(Math.round((n + 1e-9) * 100) / 100).replace('.', ',');
  const parse = (s: string) => { const t = s.replace(/\s|m$/g, '').replace(',', '.'); return /^\d+\.?\d*$|^\.\d+$/.test(t) ? Math.round(Number(t) * 100) / 100 : NaN; };
  const val = { l: 3, w: 2.4 }, KEYS = ['l', 'w'] as const; let sent = false, errT = 0;
  const area = () => val.l * val.w, all = () => area() * (1 + Number(res.value) / 100);
  const line = () => `Dužina ${show(val.l)} m, širina ${show(val.w)} m, rezerva ${res.value} odsto: ${show(all())} m² pločica`;
  const fit = () => { total.style.fontSize = ''; const w = total.scrollWidth, max = total.clientWidth; if (w > max) total.style.fontSize = `${(parseFloat(getComputedStyle(total).fontSize) * max / w).toFixed(1)}px`; };
  const draw = () => {
    const s = Math.min(1 / val.l, 0.8 / val.w), f = q('[data-floor]'); // plan box: 1 x 0.8 of its width
    f.style.setProperty('--x', String(val.l * s)); f.style.setProperty('--y', String(val.w * s)); f.style.setProperty('--k', String(3 * s)); // the picture is 3 m wide
    q('[data-lx]').textContent = `${show(val.l)} m`; q('[data-ly]').textContent = `${show(val.w)} m`; q('[data-r]').textContent = `${res.value} odsto`;
    const t = `${show(all())} m²`;
    if (total.textContent !== t) { total.textContent = t; total.classList.remove('pop'); void total.offsetWidth; total.classList.add('pop'); fit(); }
    say.firstChild!.textContent = `${show(area())} m² poda i još ${res.value} odsto `; say.lastChild!.textContent = res.value === '15' ? 'za riblju kost.' : 'za ravan slog.';
    if (sent) addToAsk('plocice', line());
  };
  const read = (now: boolean) => {
    clearTimeout(errT); let msg = '', bad: HTMLInputElement | null = null; const all: HTMLInputElement[] = [], v = { ...val };
    KEYS.forEach((k) => { const n = parse(inp[k].value), m = Number.isNaN(n) ? 'Upišite broj' : n < MIN || n > MAX ? `Od ${show(MIN)} do ${MAX} m` : ''; if (m) { all.push(inp[k]); if (!msg) { msg = m; bad = inp[k]; } } if (!m) { inp[k].removeAttribute('aria-invalid'); v[k] = n; } });
    const tell = () => { err.textContent = msg; all.forEach((i) => i.setAttribute('aria-invalid', 'true')); };
    if (!msg || now) tell(); else errT = window.setTimeout(tell, 700);
    if (msg) return bad; // the last good drawing stays
    Object.assign(val, v); draw(); return null;
  };
  KEYS.forEach((k) => {
    inp[k].addEventListener('focus', () => { inp[k].value = inp[k].value.replace(/\s*m$/, ''); inp[k].select(); });
    inp[k].addEventListener('input', () => read(false));
    inp[k].addEventListener('blur', () => { read(true); const n = parse(inp[k].value); if (!Number.isNaN(n)) inp[k].value = `${show(n)} m`; });
  });
  res.addEventListener('change', draw);
  const send = (e: Event) => { e.preventDefault(); const bad = read(true) as HTMLInputElement | null; if (bad) { bad.focus(); return; } sent = true; addToAsk('plocice', line()); goToAsk(); };
  q('[data-tiles-send]').addEventListener('click', send); q('[data-tiles-form]').addEventListener('submit', (e) => { e.preventDefault(); read(true); (document.activeElement as HTMLElement)?.blur(); });
  q('[data-tiles-form]').addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') { e.preventDefault(); (e.target as HTMLElement).blur(); } });
  if (inp.l.value !== '3 m' || inp.w.value !== '2,4 m' || res.value !== '10') read(true); // the browser kept what was typed before
  addEventListener('resize', fit);
}

/* ---------- 3. patterns ---------- */
{
  const sec = document.querySelector<HTMLElement>('[data-lay]')!, wall = sec.querySelector<HTMLElement>('[data-wall]')!, rows = [...sec.querySelectorAll<HTMLButtonElement>('[data-slog]')];
  const pic = (k: string) => wall.querySelector<HTMLElement>(`[data-pic=${k}]`)!; const alt = pic('kost').querySelector('img')!.alt;
  let run: gsap.core.Timeline | null = null;
  const warm = () => wall.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); // the other walls load when a hand comes near
  sec.addEventListener('pointerenter', warm, { once: true }); sec.addEventListener('focusin', warm, { once: true });
  const lay = async (k: string) => {
    run?.progress(1); warm();
    const next = pic(k), img = next.querySelector('img')!, end = () => { wall.querySelectorAll('[data-pic]').forEach((p) => { p.classList.toggle('on', p === next); p.querySelector('img')!.alt = p === next ? alt : ''; }); };
    if (!moves()) { end(); return; }
    try { await img.decode(); } catch { end(); return; }
    if (rows.find((r) => r.getAttribute('aria-pressed') === 'true')!.dataset.slog !== k) return; // somebody was faster
    const n = 8, course = Array.from({ length: n }, (_, i) => { const d = document.createElement('div'); d.className = 'course'; d.style.cssText = `top:${(i * 100) / n}%;height:${100 / n + 0.2}%;background-image:url("${img.currentSrc}");background-position:0 ${(i * 100) / (n - 1)}%`; return d; }).reverse(); // laid from the floor up
    wall.append(...course);
    run = gsap.timeline({ onComplete: () => { end(); course.forEach((c) => c.remove()); run = null; } });
    run.fromTo(course, { xPercent: (i: number) => (i % 2 ? 101 : -101) }, { xPercent: 0, duration: 0.7, ease: 'io', stagger: 0.07 });
  };
  rows.forEach((r) => r.addEventListener('click', () => {
    if (r.getAttribute('aria-pressed') === 'true') return;
    rows.forEach((x) => x.setAttribute('aria-pressed', String(x === r))); lay(r.dataset.slog!);
  }));
}

/* ---------- what moves with the scroll ---------- */
ready.then(() => {
  if (!moves()) return;
  // 2. the floor is laid, once
  const laid = document.querySelector<HTMLElement>('[data-laid]')!;
  gsap.set(laid, { clipPath: 'inset(0% 100% 0% 0%)' });
  ScrollTrigger.create({ trigger: laid, start: 'top 78%', once: true, onEnter: () => { gsap.to(laid, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'steps(10)', clearProps: 'clipPath' }); } });
  // 4. from the wall down to the names
  document.querySelectorAll<HTMLElement>('[data-pin]').forEach((p, i) => {
    const wide = matchMedia('(min-width:1000px)').matches, ln = p.querySelector('.ln')!, dot = p.querySelector('.dot')!, at = wide ? i * 7 : (i % 2) * 6;
    scrollMoment(dot, (tl) => { stay(tl); tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.25, ease: 'sine.out' }, 0).fromTo(ln, { scaleY: 0 }, { scaleY: 1, duration: 0.75, ease: 'sine.inOut' }, 0.25); }, `top ${(wide ? 86 : 82) - at}%`, `top ${(wide ? 60 : 56) - at}%`);
  });
  // 5. one cut through the word, once
  const cut = document.querySelector<HTMLElement>('[data-cut]')!;
  if (shown(cut)) { gsap.set(cut, { clipPath: 'inset(-10% 100% -10% -2%)' }); ScrollTrigger.create({ trigger: cut, start: 'top 82%', once: true, onEnter: () => { gsap.to(cut, { clipPath: 'inset(-10% -5% -10% -2%)', duration: 0.9, ease: 'io', clearProps: 'clipPath' }); } }); }
});
