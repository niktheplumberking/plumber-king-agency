/* Section 5: the lights in the warehouse go on shelf by shelf as they come into view. The goods simply stand there. */
import gsap from 'gsap';
import { ready } from './site';

const sec = document.querySelector<HTMLElement>('.sh');
// Phones show the groups in another order: put the links in that order too, for screen readers and the keyboard.
if (sec) {
  const list = sec.querySelector('.goods')!, items = [...list.children] as HTMLElement[], mq = matchMedia('(min-width:1000px)');
  const sort = () => list.append(...(mq.matches ? items : [...items].sort((a, b) => Number(a.dataset.n) - Number(b.dataset.n))));
  if (!mq.matches) sort();
  mq.addEventListener('change', sort);
}

ready.then(() => {
  if (!sec || !document.documentElement.classList.contains('motion')) return;
  // Two shelves in view at once: one after the other. An observer also covers the fourth shelf, which exists only on phones and tablets.
  let next = 0;
  const eye = new IntersectionObserver((seen) => seen.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    eye.unobserve(target);
    const now = gsap.ticker.time, at = Math.max(now, next); next = at + 0.2;
    gsap.fromTo(target, { opacity: 1 }, { opacity: 0, duration: 0.9, delay: at - now, ease: 'sine.inOut' });
  }), { rootMargin: '0px 0px -10% 0px' });
  sec.querySelectorAll('.lamp').forEach((l) => eye.observe(l));
});
