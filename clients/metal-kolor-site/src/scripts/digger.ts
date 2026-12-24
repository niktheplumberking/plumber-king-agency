// Words rise out of their ground line, top to bottom. The camera settles slowly on the digger with the scroll.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const root = document.getElementById('bager');
  if (!root || !document.documentElement.classList.contains('motion')) return;
  const list = root.querySelector('[data-words]')!, words = list.querySelectorAll('li > span');
  gsap.set(words, { yPercent: 130 });
  ScrollTrigger.create({
    trigger: list, start: 'clamp(top 64%)', once: true,
    onEnter: () => { gsap.fromTo(words, { yPercent: 130 }, { yPercent: 0, duration: 1.05, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' }); },
  });
  const cam = root.querySelector('[data-cam]')!;
  scrollMoment(root, (tl) => { tl.fromTo(cam, { scale: 1.06 }, { scale: 1, ease: 'sine.out' }); }, 'top bottom', 'bottom 80%');
});
