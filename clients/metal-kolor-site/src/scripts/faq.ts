/* The roller. Three beats, one after the other: the roller goes back the way it came and takes its blue and the answer with it, the rows move on
 * the empty wall, the roller paints the open row. The way out is the way in played backwards: one function draws both. */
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
  const moves = () => document.documentElement.classList.contains('motion');
  box.dataset.ok = '1';

  /** Turns the page state over at once; the motion below only plays the way there. */
  const set = (i: number) => {
    rows.forEach((r, k) => { r.classList.toggle('open', k === i); btn(r).setAttribute('aria-expanded', String(k === i)); if (k === i) btn(r).setAttribute('aria-disabled', 'true'); else btn(r).removeAttribute('aria-disabled'); });
    cur = i;
  };
  /** The roller comes from the left (in) or goes back there (out); its position decides how much paint and answer is there. */
  const sweep = (way: 'in' | 'out', dur: number, o: typeof on, a?: HTMLElement) => {
    const { s, r } = o, R = r.getBoundingClientRect(), S = s.getBoundingClientRect(), A = a?.getBoundingClientRect();
    const from = -(R.right + 10), half = R.width * (matchMedia('(min-width:1000px)').matches ? 0.12 : 0.13);
    const pct = (x: number, b: DOMRect) => gsap.utils.clamp(0, 100, ((x - b.left) / b.width) * 100);
    const d = { p: way === 'in' ? 0 : 1 };
    const draw = () => {
      const x = from * (1 - d.p), edge = R.left + x + half; // middle of the roller
      r.style.transform = `translate3d(${x}px,0,0)`;
      s.style.clipPath = d.p === 1 ? '' : `inset(-1% ${100 - pct(edge, S)}% -1% 0)`;
      if (a && A) a.style.clipPath = `inset(-20% ${100 - pct(edge, A)}% -20% 0)`;
    };
    draw();
    return gsap.to(d, { p: 1 - d.p, duration: dur, ease: IO, onUpdate: draw });
  };
  const clean = () => {
    gsap.set([...rows, ...rows.flatMap((r) => [btn(r), q(r, '.t'), q(r, '.a'), q(r, '.plus')])], { clearProps: 'transform,opacity,visibility,clipPath' });
    [on, off].forEach((o) => { o.s.style.clipPath = ''; o.r.style.transform = ''; });
    gsap.set(paints, { clearProps: 'opacity,visibility' }); off.p.hidden = true; box.classList.add('rolled');
    tl = null;
    if (next >= 0) { const n = next; next = -1; go(n); }
  };

  function go(i: number) {
    if (tl) { next = i === cur ? -1 : i; if (next >= 0) tl.timeScale(3.2); return; } // a quick second click: this roll hurries up, then the last wish is played
    if (i === cur) return;
    if (!moves()) { set(i); on.p.style.setProperty('--i', String(i)); box!.classList.add('rolled'); return; }
    const was = rows[cur], now = rows[i];
    const painted = box!.classList.contains('rolled'), SWEEP = 0.56; // a click before the first roll: nothing to take away yet
    const out = painted ? sweep('out', SWEEP, on, q(was, '.a')) : null; // measured while the old row still stands open
    const top = rows.map((r) => r.offsetTop), bt = rows.map((r) => btn(r).offsetTop);
    set(i);
    [on, off] = [off, on];
    on.p.style.setProperty('--i', String(i)); on.p.hidden = false; box!.classList.add('rolled');
    tl = gsap.timeline({ onComplete: clean });
    const OFF = out ? SWEEP - 0.08 : 0, M = 0.3, IN = OFF + M - 0.08; // a roller is outside the window for its first and last 0.1 s
    rows.forEach((r, k) => { const dy = top[k] - r.offsetTop; if (dy) tl!.fromTo(r, { y: dy }, { y: 0, duration: M, ease: MOVE, immediateRender: true }, OFF); });
    for (const r of [was, now]) {
      const k = rows.indexOf(r), t = q(r, '.t'), end = getComputedStyle(t).transform; // the matrix the CSS state asks for
      tl.fromTo(btn(r), { y: bt[k] - btn(r).offsetTop }, { y: 0, duration: M, ease: MOVE, immediateRender: true }, OFF);
      const m = end === 'none' ? new DOMMatrix() : new DOMMatrix(end);
      const other = r === was ? openText : new DOMMatrix();
      tl.fromTo(t, { x: other.e, scale: other.a }, { x: m.e, scale: m.a, duration: M, ease: MOVE, immediateRender: true }, OFF);
      if (r === now) openText = m;
    }
    if (out) tl.add(out, 0).set(off.p, { autoAlpha: 0 }, SWEEP).fromTo(q(was, '.a'), { visibility: 'visible' }, { visibility: 'hidden', duration: 0.001, immediateRender: true }, OFF);
    else off.p.hidden = true;
    tl.fromTo(q(now, '.plus'), { opacity: 1, rotation: 0 }, { opacity: 0, rotation: 90, duration: 0.3, ease: 'none', immediateRender: true }, 0)
      .fromTo(q(was, '.plus'), { opacity: 0, rotation: 90 }, { opacity: 1, rotation: 0, duration: M, ease: MOVE, immediateRender: true }, OFF)
      .add(sweep('in', SWEEP, on, q(now, '.a')), IN);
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
      tl = gsap.timeline({ onComplete: clean }).add(sweep('in', 1.05, on), 0);
    } });
  });
}
