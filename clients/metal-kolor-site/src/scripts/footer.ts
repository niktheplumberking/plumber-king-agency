/* The big name rises out of the base line once, letter by letter, as in the entrance. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
ready.then(() => {
  const big = document.querySelector<HTMLElement>('[data-big]');
  if (!big || !document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(ScrollTrigger);
  const l = [...big.querySelectorAll<HTMLElement>('span')], h = big.offsetHeight;
  gsap.set(l, { y: h });
  ScrollTrigger.create({ trigger: big, start: 'clamp(top 82%)', once: true, onEnter: () => {
    gsap.fromTo(l, { y: h }, { y: 0, duration: 0.95, stagger: 0.05, ease: 'expo.out', onComplete: () => { gsap.set(l, { clearProps: 'transform' }); } });
  } });
});
