/* /dostava/: the drive behind the windscreen, the load of the van, the straps that are pulled into the buckle. */
import gsap from 'gsap';
import { ready } from './site';
import { SCRUB, scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

/* ---------- the load ---------- */
const load = document.querySelector<HTMLElement>('[data-load]');
if (load) {
  const boxes = [...load.querySelectorAll<HTMLInputElement>('input[data-k]')], say = load.querySelector<HTMLElement>('[data-load-say]')!;
  let added = false;
  const list = () => boxes.filter((b) => b.checked).map((b) => b.value).join(', ');
  const line = () => (list() ? `Tovar: ${list()}` : '');
  const paint = () => boxes.forEach((b) => load.querySelectorAll(`[data-good="${b.dataset.k}"]`).forEach((g) => g.classList.toggle('off', !b.checked)));
  boxes.forEach((b) => b.addEventListener('change', () => { paint(); say.textContent = list() ? `U tovaru: ${list()}` : ''; if (added) addToAsk('tovar', line()); }));
  load.querySelector('[data-load-send]')!.addEventListener('click', (e) => { e.preventDefault(); added = true; addToAsk('tovar', line()); goToAsk(); });
  paint();
}
document.querySelector('[data-ask-place]')?.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); });

/* ---------- scroll moments ---------- */
ready.then(() => {
  const glass = document.querySelector('[data-glass]'), view = document.querySelector('[data-view]');
  // The first section starts under the header, so there is no way INTO it: span() (motion.ts) would leave this moment 1 px of scroll and the
  // view would jump. It gets the way OUT instead: steady, about the end of the road, done when 70% of the section is scrolled.
  if (glass && view && document.documentElement.classList.contains('motion')) {
    const sec = glass.closest<HTMLElement>('section')!;
    gsap.fromTo(view, { scale: 1 }, { scale: 1.16, ease: 'none', scrollTrigger: { trigger: sec, start: 0, end: () => sec.offsetHeight * 0.7, scrub: SCRUB } });
  }
  // The webbing slides along its strap into the buckle; the strap itself never moves and always covers where the colours meet.
  const web = document.querySelectorAll<HTMLElement>('[data-web]');
  if (web.length) scrollMoment(web[0].closest('section')!, (tl) => {
    tl.fromTo(web, { xPercent: (_i: number, el: HTMLElement) => -11 * Number(el.dataset.web) }, { xPercent: 0, ease: 'sine.out' });
  }, 'top 85%', 'top -10%');
});
