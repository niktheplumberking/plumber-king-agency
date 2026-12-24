/* Podaci o firmi: the rows are rolled on from the left, one after the other, as far as you scroll. */
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const box = document.querySelector('[data-rows]'); if (!box) return;
  scrollMoment(box, (tl) => {
    [...box.children].forEach((r, i) => tl.fromTo(r, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power1.out' }, i));
  }, 'top 88%', 'bottom 88%');
});
