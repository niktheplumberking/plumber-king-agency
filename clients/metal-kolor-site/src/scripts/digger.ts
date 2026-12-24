// Words rise out of their ground line, top to bottom. The camera settles slowly on the digger with the scroll.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const root = document.getElementById('bager');
  if (!root || !document.documentElement.classList.contains('motion')) return;
  const list = root.querySelector('[data-words]')!, lines = gsap.utils.toArray<HTMLElement>('li', list), words = lines.map((li) => li.firstElementChild!);
  gsap.set(words, { yPercent: 130 });
  // Desktop: all four when the list is well inside the window. Phone: each word as its own line comes in, so no empty ground waits.
  const desk = () => matchMedia('(min-width:1000px)').matches;
  ScrollTrigger.batch(lines, {
    once: true,
    start: (self) => (desk() ? `top-=${(self.trigger as HTMLElement).offsetTop - lines[0].offsetTop} 64%` : 'top 85%'),
    onEnter: (els) => { gsap.fromTo(els.map((li) => li.firstElementChild), { yPercent: 130 }, { yPercent: 0, duration: 1.05, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' }); },
  });
  const cam = root.querySelector('[data-cam]')!;
  scrollMoment(root, (tl) => { tl.fromTo(cam, { scale: 1.06 }, { scale: 1, ease: 'sine.out' }); }, 'top bottom', 'bottom 80%');
});
