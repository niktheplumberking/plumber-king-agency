// The van drives up with the scroll and brakes softly; the three signs light up as it comes closer; the rating bars fill once.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';

const FAR = 0.19;     // start of the drive: how much further away the van is, as part of its final distance from the camera (about 1.2 m)
const ROLL = 1170;    // degrees a wheel turns for that unit (wheel radius against wheelbase, measured in the photo)

ready.then(() => {
  const root = document.getElementById('dostava');
  if (!root || !document.documentElement.classList.contains('motion')) return;
  const road = root.querySelector('[data-road]')!, van = root.querySelector('[data-van]')!, hubs = root.querySelectorAll('[data-hub]');
  const drive = (left: number) => { const m = FAR * left; gsap.set(van, { scale: 1 / (1 + m) }); gsap.set(hubs, { rotation: -ROLL * m }); };
  const desk = matchMedia('(min-width:1000px)').matches;

  scrollMoment(road, (tl) => {
    const car = { left: 1 };
    drive(1);
    tl.fromTo(car, { left: 1 }, { left: 0, duration: 1, ease: 'sine.out', onUpdate: () => drive(car.left) }, 0);
    root.querySelectorAll('.steps li').forEach((li, i) =>
      tl.fromTo(li.querySelectorAll('[data-dim]'), { opacity: 0.55 }, { opacity: 0, duration: 0.2, ease: 'sine.inOut' }, 0.34 + i * 0.22));
  }, desk ? 'top 44%' : 'top 50%', desk ? 'bottom 78%' : 'top 4%');

  const bars = root.querySelectorAll('[data-bar]');
  gsap.set(bars, { clipPath: 'inset(0% 100% 0% 0% round 0.5rem)' });
  ScrollTrigger.create({
    trigger: root.querySelector('[data-board]'), start: 'clamp(top 72%)', once: true,
    onEnter: () => { gsap.fromTo(bars, { clipPath: 'inset(0% 100% 0% 0% round 0.5rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0.5rem)', duration: 1.1, stagger: 0.08, ease: 'power2.inOut', clearProps: 'clipPath' }); },
  });
});
