/* The roller. Three beats, one after the other: the old stroke is wiped away behind its leaving roller, the rows move on the empty wall,
 * the new roller paints the open row. Nothing moves while another layer still passes it. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';

const box = document.querySelector<HTMLElement>('[data-faq]');
if (box) {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const IO = CustomEase.create('faqIo', '0.65,0,0.35,1'), MOVE = CustomEase.create('faqMove', '0.4,0,0.2,1');
  const rows = [...box.querySelectorAll<HTMLElement>('li')], paints = [...box.querySelectorAll<HTMLElement>('[data-paint]')];
  const btn = (r: HTMLElement) => r.querySelector('button')!, q = (r: HTMLElement, s: string) => r.querySelector<HTMLElement>(s)!;
  const part = (p: HTMLElement) => ({ p, s: p.querySelector<HTMLElement>('[data-stroke]')!, r: p.querySelector<HTMLElement>('[data-rol]')! });
  let [on, off] = paints.map(part), cur = rows.findIndex((r) => r.classList.contains('open'));
  let tl: gsap.core.Timeline | null = null, next = -1;
  // the end of a dry stroke: uneven teeth, so the wiped edge looks like paint and not like a ruler
  const TEETH = Array.from({ length: 34 }, (_, i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1);
  const ragged = (x: number, depth: number) => `polygon(${TEETH.map((t, i) => { const l = (x + (t * t + (i % 3) * 0.15) * depth).toFixed(1); return `${l}px ${(i / TEETH.length) * 100}%,${l}px ${((i + 1) / TEETH.length) * 100}%`; }).join(',')},101% 101%,101% -1%)`;
  const moves = () => document.documentElement.classList.contains('motion');
  box.dataset.ok = '1';

  /** Turns the page state over at once; the motion below only plays the way there. */
  const set = (i: number) => {
    rows.forEach((r, k) => { r.classList.toggle('open', k === i); btn(r).setAttribute('aria-expanded', String(k === i)); if (k === i) btn(r).setAttribute('aria-disabled', 'true'); else btn(r).removeAttribute('aria-disabled'); });
    cur = i;
  };
  /** The new roller comes from the left; its position decides how much paint and answer is there. */
  const sweep = (dur: number, a?: HTMLElement) => {
    const { s, r } = on, R = r.getBoundingClientRect(), S = s.getBoundingClientRect(), A = a?.getBoundingClientRect();
    const from = -(R.right + 10), half = R.width * (matchMedia('(min-width:1000px)').matches ? 0.12 : 0.13);
    const pct = (x: number, b: DOMRect) => gsap.utils.clamp(0, 100, ((x - b.left) / b.width) * 100);
    const d = { p: 0 };
    const draw = () => {
      const x = from * (1 - d.p), edge = R.left + x + half; // middle of the roller
      r.style.transform = `translate3d(${x}px,0,0)`;
      s.style.clipPath = `inset(-1% ${100 - pct(edge, S)}% -1% 0)`;
      if (a && A) a.style.clipPath = `inset(-20% ${100 - pct(edge, A)}% -20% 0)`;
    };
    draw();
    return gsap.to(d, { p: 1, duration: dur, ease: IO, onUpdate: draw });
  };
  /** The old roller leaves to the right and its stroke dries up behind it. */
  const leave = (dur: number, o: typeof on) => {
    const R = o.r.getBoundingClientRect(), S = o.s.getBoundingClientRect(), away = innerWidth - R.left + 10, d = { p: 0 };
    return gsap.to(d, { p: 1, duration: dur, ease: 'sine.inOut', onUpdate: () => {
      o.s.style.clipPath = ragged(d.p * S.width * 1.02, R.width * 0.08);
      o.r.style.transform = `translate3d(${away * d.p}px,0,0)`;
    }, onComplete: () => { o.p.hidden = true; } });
  };
  const clean = () => {
    gsap.set([...rows, ...rows.flatMap((r) => [btn(r), q(r, '.t'), q(r, '.a'), q(r, '.plus')])], { clearProps: 'transform,opacity,visibility,clipPath' });
    [on, off].forEach((o) => { o.s.style.clipPath = ''; o.r.style.transform = ''; });
    off.p.hidden = true; box.classList.add('rolled');
    tl = null;
    if (next >= 0) { const n = next; next = -1; go(n); }
  };

  function go(i: number) {
    if (tl) { next = i; tl.timeScale(3.2); return; } // a quick second click: this roll hurries up, then the last wish is played
    if (i === cur) return;
    if (!moves()) { set(i); on.p.style.setProperty('--i', String(i)); box!.classList.add('rolled'); return; }
    const was = rows[cur], now = rows[i];
    const top = rows.map((r) => r.offsetTop), bt = rows.map((r) => btn(r).offsetTop);
    set(i);
    [on, off] = [off, on];
    on.p.style.setProperty('--i', String(i)); on.p.hidden = false; box!.classList.add('rolled');
    tl = gsap.timeline({ onComplete: clean });
    const OFF = 0.26, M = 0.3, IN = OFF + M - 0.08; // the new roller needs its first 0.1 s to reach the paint
    rows.forEach((r, k) => { const dy = top[k] - r.offsetTop; if (dy) tl!.fromTo(r, { y: dy }, { y: 0, duration: M, ease: MOVE, immediateRender: true }, OFF); });
    for (const r of [was, now]) {
      const k = rows.indexOf(r), t = q(r, '.t'), end = getComputedStyle(t).transform; // the matrix the CSS state asks for
      tl.fromTo(btn(r), { y: bt[k] - btn(r).offsetTop }, { y: 0, duration: M, ease: MOVE, immediateRender: true }, OFF);
      const m = end === 'none' ? new DOMMatrix() : new DOMMatrix(end);
      const other = r === was ? openText : new DOMMatrix();
      tl.fromTo(t, { x: other.e, scale: other.a }, { x: m.e, scale: m.a, duration: M, ease: MOVE, immediateRender: true }, OFF);
      if (r === now) openText = m;
    }
    tl.fromTo(q(was, '.a'), { visibility: 'visible', opacity: 1 }, { opacity: 0, duration: 0.12, ease: 'none', immediateRender: true }, 0)
      .fromTo(q(now, '.plus'), { opacity: 1, rotation: 0 }, { opacity: 0, rotation: 90, duration: 0.3, ease: 'none', immediateRender: true }, 0)
      .fromTo(q(was, '.plus'), { opacity: 0, rotation: 90 }, { opacity: 1, rotation: 0, duration: M, ease: MOVE, immediateRender: true }, OFF)
      .add(leave(OFF, off), 0).add(sweep(0.56, q(now, '.a')), IN);
  }
  let openText = new DOMMatrix(getComputedStyle(q(rows[cur], '.t')).transform.replace('none', ''));
  let wide = innerWidth;
  addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; next = -1; tl?.progress(1); if (!tl) { const s = getComputedStyle(q(rows[cur], '.t')).transform; openText = new DOMMatrix(s === 'none' ? '' : s); } });
  rows.forEach((r, i) => btn(r).addEventListener('click', () => go(i)));

  // The first stroke is rolled once, when the list comes into view.
  ready.then(() => {
    if (!moves() || box.classList.contains('rolled')) { box.classList.add('rolled'); return; }
    ScrollTrigger.create({ trigger: box, start: 'top 62%', once: true, onEnter: () => {
      if (tl || box.classList.contains('rolled')) return;
      box.classList.add('rolled');
      tl = gsap.timeline({ onComplete: clean }).add(sweep(1.05), 0);
    } });
  });
}
