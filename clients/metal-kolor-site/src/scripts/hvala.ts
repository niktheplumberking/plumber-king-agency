/* Hvala: the three steps come forward one after the other, as far as you scroll. */
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const list = document.querySelector('[data-steps]'); if (!list) return;
  scrollMoment(list, (tl) => [...list.children].forEach((li, i) => tl.fromTo(li, { opacity: 0.16, x: -24 }, { opacity: 1, x: 0, duration: 1.3, ease: 'power1.out' }, i)), 'top 72%', 'bottom 84%');
});
