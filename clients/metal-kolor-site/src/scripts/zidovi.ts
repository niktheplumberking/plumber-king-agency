/** Paints for walls (/boje-za-zidove/). The flat from above: a paint or a room is chosen, its light goes on, the bar says what to buy.
 *  Scroll moment: every wall starts as plaster and is rolled, room after room; then the light goes on in the kids' room, as in the design. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const sec = document.querySelector<HTMLElement>('[data-flat]')!;
const all = (s: string) => [...sec.querySelectorAll<HTMLElement>(s)], one = (s: string) => sec.querySelector<HTMLElement>(s)!;
const tags = all('[data-tag]'), paints = all('[data-paint]'), lits = all('[data-lit]'), bar = one('[data-bar]');
let now = 'decja', picked = false, t = 0, roll: gsap.core.Timeline | null = null;

function write() {
  const g = tags.find((x) => x.dataset.tag === now)!, say = g.dataset.say!;
  one('[data-bn]').textContent = g.querySelector('b')!.textContent;
  one('[data-br]').textContent = g.querySelector('span')!.textContent;
  one('[data-bt]').textContent = say;
  bar.classList.toggle('long', say.length > 13);
  bar.classList.remove('out');
}
function choose(id: string, from?: HTMLElement) {
  picked = true;
  if (roll) { roll.scrollTrigger?.kill(false, true); gsap.to(roll, { progress: 1, duration: 0.6, ease: 'power2.out' }); roll = null; } // a choice finishes the painting
  if (id === now) return;
  now = id;
  const p = tags.find((x) => x.dataset.tag === id)!.dataset.p;
  tags.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.tag === id)));
  paints.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.paint === p)));
  // the approved picture has the kids' room lit; its other picture is the dark one
  lits.forEach((x) => x.classList.toggle('on', x.dataset.lit === 'decja' ? id !== 'decja' : x.dataset.lit === id));
  bar.classList.add('out'); clearTimeout(t); t = window.setTimeout(write, 230);
  // the chosen tag goes into the bar: the keyboard goes on from its paint
  if (from?.dataset.tag && document.activeElement === from) paints.find((x) => x.dataset.paint === p)!.focus({ preventScroll: true });
}
sec.classList.add('ready');
all('[data-room]').forEach((x) => x.addEventListener('click', () => choose(x.dataset.room!, x)));

// "Ask for price": takes the chosen room along
document.querySelector('[data-ask-room]')?.addEventListener('click', (e) => {
  if (!picked) return;
  const g = tags.find((x) => x.dataset.tag === now)!, p = paints.find((x) => x.dataset.paint === g.dataset.p)!;
  addToAsk('soba', `${g.querySelector('b')!.textContent}: ${p.querySelector('b')!.textContent!.toLowerCase()}`);
  e.preventDefault(); goToAsk();
});

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  sec.classList.add('live');
  const flat = one('.flat'), dusk = one('[data-dusk]'), wide = matchMedia('(min-width:1000px)');
  /** The edge of the fresh paint: roller strips side by side, each a bit behind the one before. k = 0 bare, 1 painted. */
  const N = 5;
  const edge = (el: HTMLElement, k: number) => {
    const [l, a, r, b] = (wide.matches ? el.dataset.d! : el.dataset.m!).split(',').map(Number), w = (r - l) / N, pts: string[] = [];
    for (let i = 0; i < N; i++) {
      const y = a + (b - a) * gsap.utils.clamp(0, 1, k * 1.6 - (i * 0.6) / (N - 1));
      pts.push(`${(l + w * i).toFixed(2)}% ${y.toFixed(2)}%`, `${(l + w * (i + 1)).toFixed(2)}% ${y.toFixed(2)}%`);
    }
    el.style.clipPath = k >= 1 ? 'inset(0 0 100% 0)' : `polygon(${pts.join()},${r}% ${b}%,${l}% ${b}%)`;
  };
  scrollMoment(flat, (tl) => {
    roll = tl;
    tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); roll = null; }); // painted is painted: it does not go back
    ['kuhinja', 'hodnik', 'decja', 'kupatilo'].forEach((id, i) => {
      const el = one(`[data-bare=${id}]`), s = { k: 0 };
      edge(el, 0);
      tl.fromTo(s, { k: 0 }, { k: 1, duration: 1, onUpdate: () => edge(el, s.k) }, i * 0.55);
    });
    tl.fromTo(dusk, { opacity: 1 }, { opacity: 0, duration: 0.6, ease: 'sine.inOut' }, 2.3);
  }, 'top 72%', 'bottom 92%');
});

// The sum: one box after the other, in the order you count.
ready.then(() => {
  const boxes = document.querySelectorAll('[data-sum]');
  if (!boxes.length || !document.documentElement.classList.contains('motion')) return;
  gsap.fromTo(boxes, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.18, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: boxes[0].querySelector('i'), start: 'clamp(top 88%)', once: true } });
});
