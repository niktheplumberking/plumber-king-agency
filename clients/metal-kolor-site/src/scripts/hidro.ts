/* Hidroizolacija, two scroll moments: water comes at the house from every side, one place after another, and the bitumen roll
 * unrolls over the seam between "Odakle ulazi voda?" and the steps. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';

const Q = { d: '(min-width:1000px)', m: '(max-width:999.98px)', w: '(min-width:600px)' }; // w: from here on the wide house with its arrows

ready.then(() => {
  const s = document.querySelector<HTMLElement>('[data-water]'); if (!s) return;
  gsap.matchMedia().add(Q, (c) => {
    const { d, w } = c.conditions!, art = w ? 'd' : 'm';
    scrollMoment(d ? s : s.querySelector(`[data-arrows=${art}]`)!, (tl) => {
      s.querySelectorAll(`[data-arrows="${art}"] [data-place]`).forEach((p, i) => {
        p.querySelectorAll('[data-arrow]').forEach((a, k) => {
          const t = i + k * (i === 3 ? 0.12 : 0.18);
          tl.fromTo(a, { visibility: 'hidden' }, { visibility: 'visible', duration: 0.01 }, t)
            .fromTo(a.querySelectorAll('.sh'), { strokeDasharray: '1010 1010', strokeDashoffset: 1010 }, { strokeDashoffset: 0, duration: 0.6 }, t)
            .fromTo(a.querySelectorAll('.hd'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, t + 0.45);
        });
        if (d) tl.fromTo(s.querySelector(`[data-from="${i}"]`), { opacity: i ? 0.2 : 1 }, { opacity: 1, duration: 0.5 }, i);
      });
    }, d ? 'top 60%' : 'top 45%', d ? 'bottom 102%' : 'bottom 78%');
  });
});

ready.then(() => {
  const rolls = document.querySelectorAll<HTMLElement>('[data-roll]'); if (!rolls.length) return;
  gsap.matchMedia().add(Q, (c) => {
    const d = c.conditions!.d;
    scrollMoment(rolls[0], (tl) => {
      tl.fromTo(rolls, { '--s': d ? '-62%' : '-40%', '--k': d ? 1.22 : 1.1 }, { '--s': '0%', '--k': 1, ease: 'sine.out', duration: 1 }, 0);
    }, 'top 92%', d ? 'top 40%' : 'top 50%');
  });
});
