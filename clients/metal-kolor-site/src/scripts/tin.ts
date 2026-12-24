// The paint makes one slow turn as the tin comes in, and rests exactly as in the design. Once.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';

ready.then(() => {
  const el = document.querySelector<HTMLElement>('[data-turn]');
  if (!el || !document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(CustomEase);
  const ease = CustomEase.create('pour', '0.3,0,0.2,1'); // starts softly, long settle like thick paint
  ScrollTrigger.create({
    trigger: el, start: 'top 80%', once: true,
    onEnter: () => {
      el.classList.add('go');
      gsap.fromTo(el, { rotation: -360 }, { rotation: 0, duration: 9, ease, clearProps: 'transform', onComplete: () => el.classList.remove('go') });
    },
  });
});
