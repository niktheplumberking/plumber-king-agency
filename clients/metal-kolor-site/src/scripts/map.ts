/* The sign hangs still and swings once, like one pendulum, when it comes into view. The worker rises a little behind the map and looks once. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';

ready.then(() => {
  const sign = document.querySelector<HTMLElement>('[data-sign]'), who = document.querySelector<HTMLElement>('[data-who]');
  if (!sign || !document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(ScrollTrigger);
  // a damped swing: starts and ends at rest, each way smaller than the one before
  const swing = (p: number) => Math.sin(p * Math.PI * 5) * Math.exp(-2.7 * p) * Math.min(1, p * 9) * (1 - p * p);
  ScrollTrigger.create({ trigger: sign, start: 'top 60%', once: true, onEnter: () => { gsap.fromTo(sign, { rotation: 0 }, { rotation: 3.6, duration: 4, ease: swing, onComplete: () => { gsap.set(sign, { clearProps: 'transform' }); } }); } });
  if (!who) return;
  const h = who.offsetHeight;
  gsap.set(who, { y: h * 0.1, transformOrigin: '50% 100%' });
  ScrollTrigger.create({ trigger: who, start: 'top 72%', once: true, onEnter: () => {
    gsap.timeline({ defaults: { ease: 'sine.inOut' }, onComplete: () => { gsap.set(who, { clearProps: 'transform' }); } })
      .fromTo(who, { y: h * 0.1 }, { y: 0, duration: 0.9, ease: 'power2.inOut' }, 0.15)
      .fromTo(who, { rotation: 0 }, { rotation: -2.2, duration: 0.6 }, 0.85).to(who, { rotation: 0, duration: 0.8 }, 1.75);
  } });
});
