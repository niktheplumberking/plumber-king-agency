/** Alat i pribor: pick a job and the board shows its tools; rollers lay the paint; tape comes off the roll. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { stay } from './katalog-stay';
import { addToAsk } from './ask';
import { scrollMoment, getLenis } from './motion';
import './katalog-ask';
const moves = () => document.documentElement.classList.contains('motion');
const shown = (e: Element) => e.getClientRects().length > 0;

/* ---------- 2 + 3. job and board ---------- */
{
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-job]')], board = document.querySelector<HTMLElement>('[data-board]')!;
  const ask = board.querySelector<HTMLElement>('[data-board-ask]')!, sets = [...board.querySelectorAll<HTMLElement>('[data-set]')];
  let sent = false; ask.addEventListener('click', () => (sent = true));
  tabs.forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    tabs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    [...tabs.filter((x) => x !== b).sort((p, q) => +p.dataset.slot! - +q.dataset.slot!), b].forEach((x, i) => (x.dataset.slot = String(i))); // phone: the picked one comes down to the board
    const id = b.dataset.job!; board.dataset.board = id; board.setAttribute('aria-label', b.querySelector('.n')!.textContent!);
    sets.forEach((s) => { s.hidden = s.dataset.set !== id; s.classList.toggle('picked', s.dataset.set === id); });
    ask.dataset.askLine = `alat|${b.dataset.line}`; if (sent) addToAsk('alat', b.dataset.line!);
    const top = board.getBoundingClientRect().top; // the tools hang below: bring them into view when they are mostly out of it
    if (top > innerHeight * 0.5) { const y = matchMedia('(min-width:1000px)').matches ? scrollY + b.getBoundingClientRect().top - 100 : scrollY + top - innerHeight * 0.3, l = getLenis(); if (l) l.scrollTo(y, { duration: 0.9 }); else scrollTo(0, y); }
  }));
}

/* ---------- what moves with the scroll ---------- */
ready.then(() => {
  if (!moves()) return;
  // 4. the rollers lay their paint
  document.querySelectorAll<HTMLElement>('[data-roll]').forEach((li) => {
    const paint = li.querySelector('.paint')!, roller = li.querySelector('.roller')!;
    const way = () => roller.getBoundingClientRect().width / 2 + (roller as HTMLElement).offsetLeft + ((li.closest('.stage') as HTMLElement).offsetLeft || 0);
    const d = way(); // from outside the window to its place
    scrollMoment(roller, (tl) => {
      stay(tl); tl.fromTo(roller, { x: -d }, { x: 0, duration: 1, ease: 'power1.inOut' }, 0);
      tl.fromTo(paint, { clipPath: `inset(-5% ${d}px -5% -100vw)` }, { clipPath: 'inset(-5% 0px -5% -100vw)', duration: 1, ease: 'power1.inOut' }, 0);
    }, 'top 98%', 'top 56%');
  });
  // 7. the tape is pulled off its roll, once
  const tapes = [...document.querySelectorAll<HTMLElement>('[data-tape]')].filter(shown);
  gsap.set(tapes, { clipPath: 'inset(0% 0% 48% 0%)' });
  ScrollTrigger.batch(tapes, { start: 'top 70%', once: true, onEnter: (l) => { gsap.to(l, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'io', stagger: 0.12, clearProps: 'clipPath' }); } });
});
