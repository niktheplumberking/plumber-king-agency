/* /kontakt/: the week by the shop's clock, the number painted once, the street, the stars, the tape measure. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { shopState } from './open';
import { SITE } from '../data/site';

/* ---------- today ---------- */
const week = document.querySelector<HTMLElement>('[data-week]'), house = document.querySelector<HTMLElement>('[data-house]');
const today = document.querySelector<HTMLElement>('[data-open-day]');
const W = SITE.hours.week, S = SITE.hours.sat, CLOSE = (d: number) => (d === 6 ? S[1] : W[1]), OPEN = (d: number) => (d === 6 ? S[0] : W[0]);
function paint() {
  const s = shopState(), d = s.day;
  if (today) today.textContent = s.open ? `Otvoreno danas do ${CLOSE(d)} h` : s.text;
  if (!week || !house) return;
  // Open: today and its closing hour. Before opening: today and its opening hour. After that: the next day we open.
  let day = d, line = `danas do`, hour = CLOSE(d);
  if (!s.open) {
    hour = OPEN(d);
    if (/^Danas/.test(s.short)) line = 'danas od';
    else { day = d === 6 || d === 0 ? 1 : d + 1; line = day === (d + 1) % 7 ? 'sutra od' : 'od'; hour = OPEN(day); }
  }
  const li = week.querySelector<HTMLElement>(`[data-day="${day}"]`)!;
  if (house.parentElement !== li) { house.parentElement!.classList.remove('now'); li.classList.add('now'); li.append(house); }
  const name = li.dataset.name!;
  house.querySelector('[data-house-day]')!.textContent = line === 'od' ? `${name} od` : `${name}, ${line}`;
  house.querySelector('[data-house-hour]')!.textContent = String(hour);
}
paint(); setInterval(paint, 30000);

/* ---------- motion ---------- */
ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  const num = document.querySelector<HTMLElement>('[data-paint]');
  if (num) gsap.timeline({ onComplete: () => { num.dataset.dry = ''; gsap.set(num, { clearProps: 'all' }); } })
    .fromTo(num, { '--a': '0%' }, { '--a': '100%', duration: 1.1, ease: 'power2.inOut' }, 0)
    .fromTo(num, { '--b': '0%' }, { '--b': '100%', duration: matchMedia('(min-width:1000px)').matches ? 0.01 : 0.7, ease: 'power2.inOut' }, 0.75);

  // The week fills up to the closing hour: down on the desktop, to the right on the phone.
  const wide = matchMedia('(min-width:1000px)').matches;
  if (week) scrollMoment(week, (tl) => { tl.fromTo(week.querySelectorAll('[data-bar]'), wide ? { scaleY: 0.33 } : { scaleX: 0.33 }, { scaleX: 1, scaleY: 1, stagger: 0.12, ease: 'power1.out' }); }, 'top 85%', wide ? 'top 30%' : 'top 20%');
  // The street comes up from behind the map.
  const street = document.querySelector('[data-street]');
  if (street) scrollMoment(street.closest('section')!, (tl) => {
    tl.fromTo(street.querySelector('.a1'), { y: () => (wide ? 0.4 : 0.6) * innerWidth * (wide ? 0.3 : 0.7) }, { y: 0, duration: 1, ease: 'power2.out' }, 0).fromTo(street.querySelector('.a2'), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'power2.out' }, 0.12);
  }, 'top 70%', wide ? 'top 14%' : 'top 5%');
  const stars = document.querySelector('[data-fill]');
  if (stars) scrollMoment(stars.parentElement!, (tl) => { tl.fromTo(stars, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 3.85% 0% 0%)' }); }, 'top 92%', 'top 42%');
  const tape = document.querySelector('[data-tape]');
  if (tape) scrollMoment(tape, (tl) => { tl.fromTo(tape, { '--d': '46%' }, { '--d': '0%', ease: 'sine.inOut' }); }, 'top 85%', 'top 30%');
});
