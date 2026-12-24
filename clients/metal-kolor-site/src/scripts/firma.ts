/* Podaci o firmi: every row is rolled on from the left once, on time, when it comes in. Rows of the first window follow the headline. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';

ready.then(() => {
  const box = document.querySelector<HTMLElement>('[data-rows]'), root = document.documentElement.classList; if (!box) return;
  const from = { clipPath: 'inset(0% 100% 0% 0%)' }, rows = [...box.children] as HTMLElement[];
  if (!root.contains('motion') || root.contains('late')) { box.dataset.on = ''; return; } // slow line: they are read already, they stay
  gsap.set(rows, from); box.dataset.on = '';
  const roll = (r: Element, delay: number) => { if ((r as HTMLElement).dataset.up !== undefined) return; (r as HTMLElement).dataset.up = ''; gsap.fromTo(r, from, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, delay, ease: 'sine.inOut', clearProps: 'clipPath' }); };
  let first = scrollY < 10 ? 0.45 : 0; // the headline leads
  ScrollTrigger.batch(rows, { start: 'clamp(top 96%)', once: true, onEnter: (l) => { l.forEach((r, i) => roll(r, first + i * 0.12)); first = 0; } });
  box.addEventListener('focusin', (e) => { const r = rows.find((x) => x.contains(e.target as Node)); if (r) roll(r, 0); });
});
