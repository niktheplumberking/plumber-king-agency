/* Politika privatnosti: the warning (no ID number, no card number) is pasted in from the left like a strip. The rest of this page stands still. */
import { ready } from './site';
import { scrollMoment } from './motion';

ready.then(() => {
  const box = document.querySelector('[data-box]'); if (!box) return;
  scrollMoment(box, (tl) => tl.fromTo(box, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }), 'top 92%', 'top 62%');
});
