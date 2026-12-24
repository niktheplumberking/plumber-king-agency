/* Podaci o firmi: every row is rolled on from the left once, on time, when it comes in. Rows of the first window follow the headline. */
import gsap from 'gsap';
import { ready } from './site';

ready.then(() => {
  const box = document.querySelector<HTMLElement>('[data-rows]'), root = document.documentElement.classList; if (!box) return;
  const from = { clipPath: 'inset(0% 100% 0% 0%)' }, rows = [...box.children] as HTMLElement[];
  if (!root.contains('motion') || root.contains('late')) { box.dataset.on = ''; return; } // slow line: they are read already, they stay
  gsap.set(rows, from); box.dataset.on = '';
  const roll = (r: Element, delay: number) => { if ((r as HTMLElement).dataset.up !== undefined) return; (r as HTMLElement).dataset.up = ''; gsap.fromTo(r, from, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, delay, ease: 'sine.inOut', clearProps: 'clipPath' }); };
  let at = performance.now() + (scrollY < 10 ? 450 : 0); // the headline leads, then the rows, one after the other
  const io = new IntersectionObserver((l) => l.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); const now = performance.now(); at = Math.max(at, now); roll(x.target, (at - now) / 1000); at += 120; }), { rootMargin: '99999px 0px -4% 0px' });
  rows.forEach((r) => io.observe(r));
  box.addEventListener('focusin', (e) => { const r = rows.find((x) => x.contains(e.target as Node)); if (r) roll(r, 0); });
});
