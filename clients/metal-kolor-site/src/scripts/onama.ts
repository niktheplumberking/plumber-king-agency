/* /o-nama/: the shutter, the blue row that follows you, the lights at dusk, the 52 stars. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { goToAsk } from './ask';

document.querySelector('[data-to-form]')?.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); });

/* ---------- the blue row ---------- */
const rows = document.querySelector<HTMLElement>('[data-rows]');
const links = rows ? [...rows.querySelectorAll<HTMLElement>('.one')] : [];
const HOME = 2;
const mark = (i: number) => { rows!.style.setProperty('--i', String(i)); links.forEach((l, n) => l.classList.toggle('on', n === i)); };
if (rows) {
  links.forEach((l, i) => { l.addEventListener('pointerenter', () => mark(i)); l.addEventListener('focusin', () => mark(i)); });
  rows.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') mark(HOME); });
  rows.addEventListener('focusout', (e) => { if (!rows.contains(e.relatedTarget as Node)) mark(HOME); });
}

/* ---------- motion ---------- */
ready.then(() => {
  const shutter = document.querySelector<HTMLElement>('[data-shutter]');
  if (!document.documentElement.classList.contains('motion')) return;
  if (shutter) gsap.to(shutter, { yPercent: -103, duration: 1.5, delay: 0.15, ease: 'power2.inOut', onComplete: () => { shutter.dataset.up = ''; } });

  // The row walks down the list once, the first time you see it.
  if (rows) {
    mark(0);
    const io = new IntersectionObserver((l) => { if (!l.some((x) => x.isIntersecting)) return; io.disconnect(); setTimeout(() => { if (!rows.matches(':hover,:focus-within')) mark(1); }, 350); setTimeout(() => { if (!rows.matches(':hover,:focus-within')) mark(HOME); }, 800); }, { threshold: 0.6 });
    io.observe(rows);
  }

  // Dusk: first the sign with one flicker, then the shop, then the window.
  const view = document.querySelector('[data-lights]');
  if (view) scrollMoment(view, (tl) => {
    tl.fromTo('[data-lights] .sign', { opacity: 1 }, { keyframes: { opacity: [1, 0.25, 0.7, 0] }, duration: 0.35 }, 0.1)
      .fromTo('[data-lights] .entry', { opacity: 1 }, { opacity: 0, duration: 0.3, ease: 'power1.in' }, 0.4)
      .fromTo('[data-lights] .window', { opacity: 1 }, { opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.7);
  }, 'top 75%', matchMedia('(min-width:1000px)').matches ? 'top 8%' : 'top 12%');

  const stars = document.querySelectorAll<HTMLElement>('[data-ratings] i');
  if (stars.length) scrollMoment(stars[0].parentElement!, (tl) => {
    stars.forEach((s, i) => { const to = getComputedStyle(s).getPropertyValue('--p').trim(); tl.fromTo(s, { '--p': '0%' }, { '--p': to, duration: 3 }, i); });
  }, 'top 90%', 'top 42%');
});
