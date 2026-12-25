// The van drives up with the scroll and brakes softly; the three signs light up as it comes closer; the rating bars fill once.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { SCRUB } from './motion';

const FAR = 0.19;     // start of the drive: how much further away the van is, as part of its final distance from the camera (about 1.2 m)
const ROLL = 1170;    // degrees a wheel turns for that unit (wheel radius against wheelbase, measured in the photo)

ready.then(() => {
  const root = document.getElementById('dostava');
  if (!root || !document.documentElement.classList.contains('motion')) return;
  const van = root.querySelector('[data-van]')!, hubs = root.querySelectorAll('[data-hub]');
  const desk = () => matchMedia('(min-width:1000px)').matches;

  // Size and wheels follow one distance: scale = 1 / (1 + distance), so the size gets its own curve from the same braking.
  // Plain tweens (no onUpdate): a new measurement after a resize then always leaves the right picture.
  const brake = gsap.parseEase('sine.out'), small = 1 / (1 + FAR);
  const grow = (p: number) => (1 / (1 + FAR * (1 - brake(p))) - small) / (1 - small);
  // Not span(): the van must be seen driving, and it stands in the lower half of its section. So the drive starts when the section's top is just under
  // the middle of the window and is over just before the section stands under the header: about 88% of the way in, then the picture rests.
  const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: () => (desk() ? 'top 56%' : 'top 62%'), end: () => (desk() ? 'top 17%' : 'top 23%'), scrub: SCRUB } });
  tl.fromTo(van, { scale: small }, { scale: 1, duration: 1, ease: grow }, 0)
    .fromTo(hubs, { rotation: -ROLL * FAR }, { rotation: 0, duration: 1, ease: 'sine.out' }, 0);
  root.querySelectorAll('.steps li').forEach((li, i) =>
    tl.fromTo(li.querySelectorAll('[data-dim]'), { opacity: 0.55 }, { opacity: 0, duration: 0.2, ease: 'sine.inOut' }, 0.34 + i * 0.22));

  const bars = root.querySelectorAll('[data-bar]'), board = root.querySelector('[data-board]')!;
  if (!board.getClientRects().length) return; // phone: no board
  gsap.set(bars, { clipPath: 'inset(0% 100% 0% 0% round 0.5rem)' });
  ScrollTrigger.create({
    trigger: board, start: 'clamp(top 72%)', once: true,
    onEnter: () => { gsap.fromTo(bars, { clipPath: 'inset(0% 100% 0% 0% round 0.5rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 0.5rem)', duration: 1.1, stagger: 0.08, ease: 'power2.inOut', clearProps: 'clipPath' }); },
  });
});
