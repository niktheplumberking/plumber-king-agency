/* 404: the goods are set down on their line, one after the other, as far as you scroll. Names stand from the start. */
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const cols = matchMedia('(min-width:1000px)').matches ? 4 : 2, items = [...document.querySelectorAll('[data-goods]>li')];
  for (let r = 0; r < items.length; r += cols) {
    const row = items.slice(r, r + cols), pics = row.map((li) => li.querySelector('.pic img')!);
    scrollMoment(row[0], (tl) => pics.forEach((p, i) => tl.fromTo(p, { opacity: 0, yPercent: -22 }, { keyframes: [{ opacity: 1, yPercent: -8, duration: 0.6 }, { yPercent: 0, duration: 0.5 }], ease: 'power1.in' }, i * 0.45)), 'top 88%', 'bottom 80%');
  }
});
