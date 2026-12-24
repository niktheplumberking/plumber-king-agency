/* Section 5: the lights in the warehouse go on shelf by shelf as they come into view. The goods simply stand there. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  gsap.registerPlugin(ScrollTrigger);
  const lamps = [...sec.querySelectorAll<HTMLElement>('.lamp')].filter((l) => l.offsetHeight);
  let next = 0, left = lamps.length; // two shelves in view at once: one after the other, never together
  lamps.forEach((lamp) => ScrollTrigger.create({
    trigger: lamp, start: 'top 66%', once: true,
    onEnter: () => {
      const now = gsap.ticker.time, at = Math.max(now, next); next = at + 0.28;
      gsap.fromTo(lamp, { opacity: 1 }, { opacity: 0, duration: 1.1, delay: at - now, ease: 'sine.inOut', onComplete: () => { if (!--left) { sec.classList.add('lit'); gsap.set(lamps, { clearProps: 'opacity' }); } } });
    },
  }));
});
