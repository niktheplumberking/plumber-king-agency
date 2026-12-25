/** Maxima shade card. Scroll moments: the strip gets its note and its lines; one brush paints four bare surfaces green. */
import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

// "Imate broj?": the form gets a line that waits for the number
document.querySelector('[data-ask-number]')?.addEventListener('click', (e) => {
  e.preventDefault(); addToAsk('nijansa', 'Broj nijanse: '); goToAsk();
  const t = document.querySelector<HTMLTextAreaElement>('[data-ask-msg]');
  if (t && t.value.includes('Broj nijanse: ')) { const i = t.value.lastIndexOf('Broj nijanse: ') + 14, e = t.value.indexOf('\n', i), at = e < 0 ? t.value.length : e; t.setSelectionRange(at, at); }
});

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  const wide = matchMedia('(min-width:1000px)').matches;
  const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!, all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  const once = (tl: gsap.core.Timeline, end?: () => void) => tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); end?.(); }); // done stays done

  const run: gsap.core.Timeline[] = [], finish = (tl?: gsap.core.Timeline) => { if (tl?.scrollTrigger) tl.progress(1); }; // the approved picture, at once
  matchMedia('(min-width:1000px)').addEventListener('change', () => run.forEach(finish)); // a turned tablet has other parts: no half-painted wall

  // 1. The strip: written by hand, stamped, then a line from each part to its name.
  const pen = q('[data-pen]'), stamp = q('[data-stamp]'), parts = all('[data-part]');
  gsap.registerPlugin(DrawSVGPlugin);
  scrollMoment(q('[data-num]'), (tl) => {
    run[0] = tl; once(tl, () => gsap.set([pen, ...parts], { clearProps: 'clipPath,opacity,transform' }));
    tl.fromTo(stamp, { scale: 1.5, opacity: 0, rotation: -6 }, { scale: 1, opacity: 1, rotation: -6, duration: 0.25, ease: 'power2.in' }, 0)
      .fromTo(pen, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', duration: 0.6 }, 0.2);
    if (wide) {
      const [a, ca, b, cb, c, , d, cd] = [...q<SVGElement>('[data-lines]').children]; // Broj, Ime, Proizvod (white half, dark half)
      const pair = (i: number) => parts.slice(i * 2, i * 2 + 2);
      const line = (path: Element[], dot: Element, i: number, at: number) => {
        tl.fromTo(dot, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.2, ease: 'back.out(2.2)' }, at)
          .fromTo(path, { drawSVG: '100% 100%' }, { drawSVG: '0% 100%', duration: 0.4 }, at + 0.1)
          .fromTo(pair(i), { opacity: 0 }, { opacity: 1, duration: 0.3 }, at + 0.35);
      };
      gsap.set(c.nextElementSibling, { opacity: 0 }); // the dot that lies under its twin
      line([a], ca, 0, 0.3); line([b], cb, 1, 0.6); line([c, d], cd, 2, 0.9);
    }
  }, 'top 72%', wide ? 'bottom 38%' : 'bottom 30%');

  // 2. Four surfaces: bare first, the green goes over them in one stroke; the words come with the paint.
  const four = q('[data-four]'), bare = q('[data-bare]'), panels = all('[data-panel]');
  four.classList.add('live');
  // the edge of the stroke: one row per bristle, each a little longer or shorter than its neighbour
  const N = 84, bristle = Array.from({ length: N }, (_, i) => Math.sin(i * 0.19) * 0.9 + Math.sin(i * 0.63 + 1) * 0.6 + Math.sin(i * 2.7) * 0.45 + (i % 7 === 3 ? -1.4 : 0) + (i % 11 === 5 ? 1 : 0));
  const s = { k: -4 };
  const edge = () => {
    const pt = (x: string, i: number) => { const y = `${((i / N) * 100).toFixed(2)}%`; return wide ? `${x} ${y}` : `${y} ${x}`; };
    const e = bristle.map((d, i) => { const x = `${Math.max(0, s.k + d).toFixed(2)}%`; return `${pt(x, i)},${pt(x, i + 0.8)}`; }).join();
    bare.style.clipPath = wide ? `polygon(100% 0,${e},100% 100%)` : `polygon(0 100%,${e},100% 100%)`;
  };
  edge();
  scrollMoment(bare, (tl) => {
    run[1] = tl; once(tl, () => { bare.style.clipPath = ''; four.classList.remove('live'); gsap.set(panels, { clearProps: 'opacity' }); });
    tl.fromTo(s, { k: -4 }, { k: 104, duration: 1, onUpdate: edge }, 0);
    panels.forEach((p, i) => tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.14 }, (i + (wide ? 0.75 : 0.6)) / 4 - 0.02));
  }, wide ? 'top 45%' : 'top 70%', wide ? 'bottom 100%' : 'bottom 85%');
  four.querySelector('ul')!.addEventListener('focusin', () => finish(run[1])); // keyboard: the links are there when the focus comes
});
