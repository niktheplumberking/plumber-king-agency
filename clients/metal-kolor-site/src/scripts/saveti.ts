/* Saveti: three things move here.
 *  1 the notebook (desktop): after the headline the room is sketched and the sum is written line by line. Once, on time.
 *  2 the sum: the blue is rolled over the last row while the litres count up to 6,5. Once, on time: it never rests on a wrong number.
 *  3 "Ovo kod nas nećete pročitati": the cross, then our answer rolled open beside it, row after row. Follows the scroll. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';

const on = () => document.documentElement.classList.contains('motion');
const comma = (n: number) => n.toFixed(1).replace('.', ',');

function notebook(sec: HTMLElement) {
  const lines = [...sec.querySelectorAll<HTMLElement>('.hw')], art = sec.querySelector<SVGElement>('.v2')!, strokes = [...art.querySelectorAll('path')];
  const show = () => gsap.set([art, ...lines], { visibility: 'visible' });
  if (!on() || document.documentElement.classList.contains('late') || !matchMedia('(min-width:1000px)').matches || scrollY > 300) { show(); return; }
  const tl = gsap.timeline({ delay: 0.55, onComplete: () => { gsap.set(strokes, { clearProps: 'strokeDasharray,strokeDashoffset' }); gsap.set(lines, { clearProps: 'clipPath' }); } });
  // the pencil: long lines slower than short ones, the hidden rest of a stroke has no round cap showing
  strokes.forEach((p, i) => {
    const l = p.getTotalLength() + 6, white = p.getAttribute('stroke') === '#EFEBE0';
    if (white) { gsap.set(p, { opacity: 0 }); tl.to(p, { opacity: 1, duration: 0.2 }, 0.5); return; }
    tl.fromTo(p, { strokeDasharray: `${l} ${l}`, strokeDashoffset: l + 2 }, { strokeDashoffset: 0, duration: 0.35 + l / 1600, ease: 'sine.inOut' }, i * 0.1);
  });
  const [w, h, z, ...sum] = lines;
  const write = (el: HTMLElement, at: number, d: number) => tl.fromTo(el, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% -4% -20% 0%)', duration: d, ease: 'sine.inOut' }, at);
  write(w, 0.9, 0.3); write(h, 1.15, 0.3); write(z, 1.35, 0.4);
  sum.forEach((el, i) => write(el, 1.65 + i * 0.42, 0.5));
  show();
}

function sum(sec: HTMLElement) {
  const fill = sec.querySelector('[data-fill]')!, num = sec.querySelector<HTMLElement>('[data-count]')!, rows = sec.querySelectorAll('.r:not(.r4) dd'), d = { v: 0 };
  const last = num.closest<HTMLElement>('.r')!; let free = 0; // when the rows above are written
  gsap.set(rows, { opacity: 0 }); gsap.set(fill, { scaleX: 0, transformOrigin: '0% 50%' }); gsap.set(num.parentElement, { opacity: 0 });
  ScrollTrigger.create({ trigger: rows[0], start: 'clamp(top 88%)', once: true, onEnter: () => { free = gsap.ticker.time + 0.6; gsap.to(rows, { opacity: 1, duration: 0.4, stagger: 0.15, ease: 'sine.inOut', clearProps: 'opacity' }); } });
  ScrollTrigger.create({ trigger: last, start: 'clamp(top 90%)', once: true, onEnter: () => {
    gsap.timeline({ delay: Math.max(0, free - gsap.ticker.time), onComplete: () => { num.textContent = '6,5'; } })
      .to(fill, { scaleX: 1, duration: 0.9, ease: 'sine.inOut', clearProps: 'transform' }, 0)
      .to(num.parentElement, { opacity: 1, duration: 0.25, clearProps: 'opacity' }, 0)
      .fromTo(d, { v: 0 }, { v: 6.5, duration: 0.9, ease: 'sine.inOut', onUpdate: () => { num.textContent = comma(d.v); } }, 0);
  } });
}

function versus(sec: HTMLElement) {
  const phone = matchMedia('(max-width:999px)').matches, roll = [...sec.querySelectorAll('[data-roll]')], x = sec.querySelectorAll<SVGPathElement>('[data-x]');
  const from = phone ? 'inset(0% 100% 0% 0%)' : 'inset(0% 61.3% 0% 38.8%)', to = phone ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 38.8%)';
  scrollMoment(sec, (tl) => {
    if (!phone) tl.fromTo(roll[0], { clipPath: from }, { clipPath: to, duration: 0.7, ease: 'sine.inOut' }, 0);
    x.forEach((p, i) => {
      tl.fromTo(p, { strokeDasharray: '24 24', strokeDashoffset: 25 }, { strokeDashoffset: 0, duration: 0.35 }, 0.15 + i * 0.6)
        .fromTo(roll[i + 1], { clipPath: from }, { clipPath: to, duration: 0.8, ease: 'sine.inOut' }, 0.35 + i * 0.6);
    });
  }, phone ? 'top 70%' : 'top 65%', phone ? 'top 0%' : 'top 12%');
}

const q = (s: string) => document.querySelector<HTMLElement>(s);
const notes = q('[data-notes]'), s2 = q('[data-sum]'), s6 = q('[data-versus]');
if (notes) ready.then(() => notebook(notes));
if (s2) ready.then(() => sum(s2));
if (s6) ready.then(() => versus(s6));
