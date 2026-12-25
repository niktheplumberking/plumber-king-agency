/* /gips-ploce-i-suva-gradnja/ : 1) name tags on photos: dot, line, tag, once. 2) the partition draws itself in building order with the scroll,
 * 3) the knife pulls the compound over the joint with the scroll. At the end both are exactly the design. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';

const seen = (e: Element) => e.getClientRects().length > 0, motion = () => document.documentElement.classList.contains('motion');

/* ---------- 1 tags ---------- */
const tag = (tl: gsap.core.Timeline, g: Element, at: number) => {
  tl.fromTo(g.querySelector('circle'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.35, ease: 'power2.out' }, at)
    .fromTo(g.querySelector('path'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, at + 0.15)
    .fromTo(g.querySelector('.tg'), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'sine.out' }, at + 0.45);
};
ready.then(() => {
  if (!motion()) return;
  document.querySelectorAll('[data-labs]').forEach((s) => {
    if (!seen(s) || s.closest('[data-joint]')) return;
    const hero = !!s.closest('.sec')!.querySelector('h1');
    const tl = gsap.timeline({ delay: hero ? 0.7 : 0, scrollTrigger: hero ? undefined : { trigger: s, start: 'top 45%', once: true } });
    s.querySelectorAll('[data-lab]').forEach((g, i) => tag(tl, g, i * 0.22));
  });
});

/* ---------- 2 the partition ---------- */
ready.then(() => {
  const f = document.querySelector<HTMLElement>('[data-frame]')!, svg = [...f.querySelectorAll('svg')].find(seen)!, [m1, m2, m3] = f.querySelectorAll('[data-mt]');
  // building order: floor track 0, ceiling track 1, studs 2..8, door 9, measures 10
  scrollMoment(f, (tl) => {
    svg.querySelectorAll<SVGPathElement>('[data-dr]').forEach((p) => {
      const n = Number(p.dataset.dr), at = n < 2 ? n * 0.6 : n < 9 ? 1.4 + (n - 2) * 0.35 : n === 9 ? 4.2 : 4.9;
      tl.fromTo(p, { strokeDashoffset: 1001 }, { strokeDashoffset: 0, duration: n < 2 ? 1 : 0.9, ease: 'power1.inOut' }, at).fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.01 }, at);
    });
    tl.fromTo(m3, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 4.6).fromTo([m1, m2], { opacity: 0 }, { opacity: 1, duration: 0.5 }, 5.4);
  }, 'top 82%', matchMedia('(min-width:1000px)').matches ? 'bottom 88%' : 'bottom 62%');
});

/* ---------- 3 the knife ---------- */
ready.then(() => {
  const box = document.querySelector<HTMLElement>('[data-joint]')!, plate = box.querySelector<HTMLElement>('[data-plate]')!, knife = box.querySelector<HTMLElement>('[data-knife]')!, wide = matchMedia('(min-width:1000px)').matches;
  const labs = [...box.querySelectorAll('[data-labs]')].find(seen)!, g = [...labs.querySelectorAll('[data-lab]')], masa = g[2];
  if (!motion()) return;
  const imgs = [plate, knife].map((p) => p.querySelector('img')!); imgs.forEach((i) => (i.loading = 'eager'));
  const far = () => plate.parentElement!.offsetWidth * (wide ? 0.3014 : 0.7045); // from the end of the compound to where the knife rests
  Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => {
    if (imgs.some((i) => !i.naturalWidth)) return;
    scrollMoment(box, (tl) => {
      tl.fromTo([plate, knife], { visibility: 'visible' }, { visibility: 'hidden', duration: 0.001 }, 1)
        .fromTo(knife, { x: far }, { x: 0, duration: 1, ease: 'sine.inOut' }, 0)
        .fromTo(plate, { clipPath: 'inset(0% 1.16% 0% 0%)' }, { clipPath: 'inset(0% 51.63% 0% 0%)', duration: 1, ease: 'sine.inOut' }, 0)
        .fromTo(masa, { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.9);
    }, wide ? 'top 55%' : 'top 70%', wide ? 'top 4%' : 'top 18%');
  });
});
