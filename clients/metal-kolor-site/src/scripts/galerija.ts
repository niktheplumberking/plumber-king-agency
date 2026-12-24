/* /galerija/: the door, the row of pictures, "Pitajte za ovo", the walk past the shelves, the frame that straightens. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

/* ---------- the row ---------- */
const row = document.querySelector<HTMLElement>('ul[data-row]');
if (row) {
  const items = [...row.children] as HTMLElement[];
  // On the phone only the picture you look at has its caption, the one that peeks in from the side has none yet.
  row.classList.add('js');
  const io = new IntersectionObserver((l) => l.forEach((x) => x.target.classList.toggle('in', x.intersectionRatio > 0.6)), { root: row, threshold: [0, 0.6, 1] });
  items.forEach((i) => io.observe(i));
  const at = (i: number) => Math.min(items[i].offsetLeft - items[0].offsetLeft, row.scrollWidth - row.clientWidth);
  // Quick taps count on from the stop the row is still on its way to; a hand on the row, or standing still, forgets it.
  let goal: number | null = null, rest = 0; const forget = () => { goal = null; }, settle = () => { clearTimeout(rest); rest = window.setTimeout(forget, 200); };
  row.addEventListener('scroll', settle, { passive: true }); // no scroll step for 0.2 s = it stands still (scrollend is missing in older Safari)
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach((e) => row.addEventListener(e, forget, { passive: true })); addEventListener('resize', forget);
  document.querySelectorAll<HTMLElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const end = row.scrollWidth - row.clientWidth, x = goal ?? row.scrollLeft, next = Number(b.dataset.step) > 0;
    // The next stop in that direction; after the last one round to the other end.
    const stops = [...new Set(items.map((_, i) => Math.round(at(i))))];
    if (goal !== null && Math.abs(goal - (next ? end : 0)) < 2) return; // already on its way to the end: the round to the other side needs a tap at rest
    const to = next ? stops.find((s) => s > x + 4) ?? 0 : [...stops].reverse().find((s) => s < x - 4) ?? end;
    goal = Math.abs(to - row.scrollLeft) > 1 ? to : null; settle();
    row.scrollTo({ left: to, behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'instant' });
  }));
}

/* ---------- to the enquiry ---------- */
document.querySelectorAll<HTMLElement>('[data-ask-pic]').forEach((b) => b.addEventListener('click', (e) => {
  e.preventDefault(); addToAsk('slika', `Pišem u vezi sa: „${b.dataset.askPic}“`); goToAsk();
}));
document.querySelector('[data-ask-go]')?.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); });

/* ---------- motion ---------- */
ready.then(() => {
  const leaves = document.querySelectorAll<HTMLElement>('[data-leaf]');
  if (!document.documentElement.classList.contains('motion')) return;
  // Steel on a rail: slow to start, slow to stop.
  gsap.to(leaves, { x: 0, y: 0, duration: 1.5, delay: 0.1, ease: 'power2.inOut', onComplete: () => leaves.forEach((l) => { l.dataset.open = ''; gsap.set(l, { clearProps: 'transform' }); }) });

  // Walking past the shelves: near things pass faster than far ones. Each picture ends as it was taken.
  document.querySelectorAll<HTMLElement>('[data-view]').forEach((v, i) => {
    const near = v.dataset.view === '2', pic = v.firstElementChild!;
    scrollMoment(v, (tl) => { tl.fromTo(pic, { scale: near ? 1.24 : 1.14, xPercent: near ? 9 - i : 6 }, { scale: 1, xPercent: 0, ease: 'sine.out' }); }, 'top 100%', near ? 'bottom 75%' : 'top 12%');
  });
  const frame = document.querySelector('[data-frame]');
  if (frame) scrollMoment(frame, (tl) => { tl.fromTo(frame, { rotation: -2.6 }, { rotation: 1.1, duration: 0.6, ease: 'sine.inOut' }).to(frame, { rotation: 0, duration: 0.4, ease: 'sine.inOut' }); }, 'top 80%', 'top 22%');
});
