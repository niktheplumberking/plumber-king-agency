/** Facade paints (/boje-za-fasadu/). Hero: morning, noon and dusk on the same house.
 *  Scroll moments: the last part of the old wall is rolled from primer to green; the house with its two measures draws itself. */
import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ready } from './site';
import { scrollMoment } from './motion';

const hero = document.querySelector<HTMLElement>('[data-light]')!, tabs = [...hero.querySelectorAll<HTMLElement>('[data-to]')];
const load = () => hero.classList.add('ready'); // the other two lights load after the page itself
if (document.readyState === 'complete') setTimeout(load, 600); else addEventListener('load', () => setTimeout(load, 600), { once: true });
tabs.forEach((b) => b.addEventListener('click', () => {
  load(); hero.dataset.light = b.dataset.to!;
  tabs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));

const shown = (s: string) => [...document.querySelectorAll<HTMLElement>(s)].find((x) => x.getClientRects().length);

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  // 1. The primer goes away in roller strips, one a bit behind the other: under it is the approved picture.
  const raw = shown('[data-raw]'), wall = raw?.parentElement;
  if (raw && wall) {
    const N = 5, s = { k: 0 };
    const edge = () => {
      const pts: string[] = [];
      for (let i = 0; i < N; i++) {
        const y = 100 * gsap.utils.clamp(0, 1, s.k * 1.6 - (i * 0.6) / (N - 1));
        pts.push(`${(100 / N) * i}% ${y.toFixed(2)}%`, `${(100 / N) * (i + 1)}% ${y.toFixed(2)}%`);
      }
      raw.style.clipPath = `polygon(${pts.join()},100% 100%,0 100%)`;
    };
    edge(); raw.closest('.s')!.classList.add('live');
    scrollMoment(raw, (tl) => {
      tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); raw.style.visibility = 'hidden'; }); // painted stays painted
      tl.fromTo(s, { k: 0 }, { k: 1, duration: 1, onUpdate: edge });
    }, 'top 72%', matchMedia('(min-width:1000px)').matches ? 'bottom 85%' : 'bottom 45%');
  }
  // 2. The drawing: ground, walls and roof, windows, then height and length, the loose patch of old paint last.
  const svg = shown('[data-draw]');
  if (svg) {
    gsap.registerPlugin(DrawSVGPlugin);
    const kids = [...svg.children] as SVGElement[], patch = kids.pop()!, measure = kids.splice(-2), ground = kids.pop()!;
    const lines = kids.filter((x) => x.getAttribute('stroke')), fills = kids.filter((x) => !x.getAttribute('stroke'));
    const labels = [...document.querySelectorAll<HTMLElement>('[data-lab]')];
    scrollMoment(svg, (tl) => {
      tl.eventCallback('onComplete', () => tl.scrollTrigger?.kill(false, true)); // drawn stays drawn
      tl.fromTo(ground, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5 }, 0.15)
        .fromTo(lines, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.5, stagger: 0.06 }, 0.2)
        .fromTo(fills, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, 0.5)
        .fromTo(measure, { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', duration: 0.5, stagger: 0.35 }, 1.2)
        .fromTo([ground, ...lines], { opacity: 0 }, { opacity: (_: number, x: SVGElement) => Number(x.getAttribute('opacity') ?? 1), duration: 0.05, stagger: 0.06 }, 0.15) // no dots before a line starts
        .fromTo(measure, { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: 0.35 }, 1.2)
        .fromTo(labels, { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.35 }, 1.4)
        .fromTo(patch, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.9);
    }, 'top 60%', 'bottom 82%');
  }
});
