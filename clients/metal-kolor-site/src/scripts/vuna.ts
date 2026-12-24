/* /kamena-vuna-i-zvucna-izolacija/ : fire, sound and vapour come in from the left with the scroll and meet the wool. Fire stops, sound comes out small,
 * vapour goes through. At the end it is exactly the approved photo. (The unrolling roll in the hero is CSS, see vuna/Hero.astro.) */
import { ready } from './site';
import { scrollMoment } from './motion';

const seen = (e: Element) => e.getClientRects().length > 0;
/** The dark over what has not come yet draws back to the right, with a soft edge. */
const veil = (e: HTMLElement) => { const m = 'linear-gradient(90deg,transparent calc(var(--p) - 35%),#000 var(--p))'; e.style.maskImage = m; e.style.setProperty('-webkit-mask-image', m); e.style.setProperty('--p', '0%'); return e; };
ready.then(() => {
  const sec = document.querySelector<HTMLElement>('#sta-stane-sta-prode')!;
  if (!document.documentElement.classList.contains('motion')) return;
  const [fire, inn, out] = ['fire', 'in', 'out'].map((n) => veil(sec.querySelector<HTMLElement>(`[data-dk=${n}]`)!)), cold = sec.querySelector('[data-cold]')!;
  const wv = [...sec.querySelectorAll('[data-wave]')].find(seen)!, [a, b] = wv.querySelectorAll('path');
  const wide = matchMedia('(min-width:1000px)').matches, from = wide ? 'top 78%' : 'top 80%', to = wide ? 'bottom 72%' : 'bottom 66%';
  scrollMoment(fire, (t) => { t.fromTo(fire, { '--p': '0%' }, { '--p': '136%', duration: 1 }, 0).fromTo(cold, { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0.6); }, from, to);
  // the sound has no box of its own: the first path is its trigger
  scrollMoment(a, (t) => {
    t.fromTo(a, { strokeDashoffset: 1.002 }, { strokeDashoffset: 0, duration: 1 }, 0).fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0)
      .fromTo(b, { strokeDashoffset: 1.002 }, { strokeDashoffset: 0, duration: 0.3 }, 1.15).fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 1.15);
  }, wide ? 'top 84%' : 'top 80%', wide ? 'bottom 58%' : 'bottom 50%');
  scrollMoment(inn, (t) => { t.fromTo(inn, { '--p': '0%' }, { '--p': '136%', duration: 1 }, 0).fromTo(out, { '--p': '0%' }, { '--p': '136%', duration: 0.8 }, 0.95); }, from, wide ? 'bottom 82%' : 'bottom 62%');
});
