/* Recenzije.
 *  Hero   the number is painted on the wall, then the stars, one by one.
 *  Tins   52 ratings are put on the shelf one by one and counted. Once, on time.
 *  Names  rows pass by with the scroll; by hand (finger, mouse, keyboard) any time, also without motion.
 *  Topics the white bars are pushed out, the number counts. Once, on time.
 *  Rate   the stars fill up to the one under the finger; the link opens Google. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { scrollMoment } from './motion';

const on = () => document.documentElement.classList.contains('motion');
const wide = matchMedia('(min-width:1000px)');
const all = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

function hero() {
  const num = document.querySelector<HTMLElement>('[data-num]'), stars = all('[data-star]');
  if (!num) return;
  const sec = num.closest<HTMLElement>('[data-painted]')!; sec.dataset.on = ''; // from here on GSAP holds the start states
  if (!on() || scrollY > 300 || document.documentElement.classList.contains('late')) return; // slow line: it is read already, it stays
  // the scratches of the wall come with the paint, otherwise the number shows as a shadow before it is there
  const wall = document.querySelector('[data-scratch]'); if (wall) gsap.fromTo(wall, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.1, ease: 'sine.inOut', clearProps: 'opacity' });
  gsap.fromTo(num, { clipPath: 'inset(-5% 100% -25% 0%)' }, { clipPath: 'inset(-5% 0% -25% 0%)', duration: 1.1, ease: 'power2.inOut', clearProps: 'clipPath' });
  gsap.fromTo(stars, { opacity: 0, scale: 0.6, svgOrigin: '10 10' }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.11, delay: 0.6, ease: 'back.out(1.7)', clearProps: 'all' });
}

/* Where the tins stand in the picture (design px). from the left; tops of the rows from the shelf up. */
const SHELF = {
  desk: { W: 1440, H: 918, floor: 846, row: 88.2, top: 757, pitch: 70.55, tin: 66.6, cols: 12, x: [79.6, 961.6, 1137.6, 1305.4] },
  phone: { W: 390, H: 770, floor: 730, row: 33.75, top: 695.5, pitch: 26.95, tin: 25.9, cols: 7, x: [18.2, 217.4, 281.4, 345.4] },
};
/** The outline of the first k tins, 5 stars first, bottom row first. */
export function stacked(k: number, g: (typeof SHELF)['desk']): string {
  if (k >= 52) return 'none';
  const groups = [46, 4, 1, 1], cols = [g.cols, 2, 1, 1], pts: [number, number][] = [[0, g.H], [0, g.floor]];
  let left = k;
  groups.forEach((n, i) => {
    const have = Math.max(0, Math.min(n, left)); left -= n;
    for (let c = 0; c < cols[i]; c++) {
      const high = Math.floor(have / cols[i]) + (c < have % cols[i] ? 1 : 0); if (!high) continue;
      const a = g.x[i] + c * g.pitch, b = a + (c < cols[i] - 1 ? g.pitch : g.tin), y = g.top - (high - 1) * g.row;
      pts.push([a, g.floor], [a, y], [b, y], [b, g.floor]);
    }
  });
  pts.push([g.W, g.floor], [g.W, g.H]);
  return `polygon(${pts.map(([x, y]) => `${((x / g.W) * 100).toFixed(2)}% ${((y / g.H) * 100).toFixed(2)}%`).join(',')})`;
}
function tins(sec: HTMLElement) {
  const pic = sec.querySelector<HTMLElement>('[data-shelf]')!, num = all('[data-n]', sec), d = { k: 0 };
  const GOT = [46, 4, 1, 0, 1]; let was = -1, g = wide.matches ? SHELF.desk : SHELF.phone;
  const put = () => {
    const k = Math.round(d.k); if (k === was) return; was = k;
    pic.style.clipPath = stacked(k, g);
    let left = k;
    num.forEach((e, i) => { const have = Math.max(0, Math.min(GOT[i], left)); left -= GOT[i]; e.textContent = String(have); e.style.opacity = have || (i === 3 && k >= 51) ? '' : '0'; });
  };
  put();
  // starts when most of the shelf stands in the window; a number is there only from its first tin on
  ScrollTrigger.create({ trigger: sec, start: () => `clamp(${wide.matches ? 74 : 80}% bottom)`, once: true, onEnter: () => { g = wide.matches ? SHELF.desk : SHELF.phone; gsap.to(d, { k: 52, duration: 1, ease: 'sine.inOut', onUpdate: put, onComplete: () => { pic.style.clipPath = ''; } }); } });
}

function names(sec: HTMLElement) {
  const rows = all('[data-row]', sec).filter((r) => r.getClientRects().length), rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  rows.forEach((r) => {
    r.scrollLeft = Number(r.dataset.at) * rem;
    // pull with the mouse (a finger scrolls by itself)
    let x = 0, at = 0;
    const move = (e: PointerEvent) => { r.scrollLeft = at - (e.clientX - x); }, end = () => { removeEventListener('pointermove', move); };
    r.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button) return; e.preventDefault(); r.focus({ preventScroll: true }); x = e.clientX; at = r.scrollLeft; addEventListener('pointermove', move); addEventListener('pointerup', end, { once: true }); });
  });
  if (!on()) return;
  scrollMoment(sec, (tl) => rows.forEach((r) => {
    const way = Number(r.dataset.row), go = (wide.matches ? 40 : 14) * rem, room = Number(r.dataset.at) * rem;
    // to the left it may run on; to the right only as far as names stand there
    tl.fromTo(r.firstElementChild!, { x: way < 0 ? Math.min(go, room) : -go }, { x: way < 0 ? -go : Math.min(go, room), duration: 1 }, 0);
  }), 'top bottom', 'bottom top');
}

function topics() {
  all('[data-topic]').forEach((t) => {
    const fill = t.querySelector<HTMLElement>('[data-fill]')!, of = t.querySelector('[data-of]')!, num = t.querySelector<HTMLElement>('[data-count]')!, name = t.querySelector('h3')!;
    const n = Number(num.textContent), d = { v: 0 };
    const o = () => ((name.offsetLeft - fill.offsetLeft) / name.offsetWidth) * 100; // the name starts a little further in than the bar
    // Until the bar comes in there is no number at all, so nobody reads a wrong one.
    gsap.set(fill, { clipPath: 'inset(0% 100% 0% 0%)' }); gsap.set(name, { clipPath: 'inset(0% 110% 0% 0%)' }); gsap.set(of, { opacity: 0 });
    ScrollTrigger.create({ trigger: fill, start: 'clamp(top 88%)', once: true, onEnter: () => {
      // the bar moves from the left edge; the name rides on it, the number walks in front of it
      gsap.timeline({ defaults: { duration: 0.9, ease: 'sine.inOut' }, onComplete: () => { num.textContent = String(n); } })
        .fromTo(fill, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'clipPath' }, 0)
        .fromTo(name, { clipPath: `inset(0% ${100 + o()}% 0% 0%)` }, { clipPath: `inset(0% ${o()}% 0% 0%)`, clearProps: 'clipPath' }, 0)
        .fromTo(of, { x: -fill.offsetWidth }, { x: 0, clearProps: 'transform' }, 0).to(of, { opacity: 1, duration: 0.2, clearProps: 'opacity' }, 0)
        .fromTo(d, { v: 0 }, { v: n, onUpdate: () => { num.textContent = String(Math.round(d.v)); } }, 0);
    } });
  });
}

function rate(box: HTMLElement) {
  const st = all<HTMLAnchorElement>('a', box); let chosen = 0;
  const show = (n: number) => st.forEach((a, i) => a.classList.toggle('on', i < n));
  st.forEach((a, i) => { a.addEventListener('pointerenter', () => show(i + 1)); a.addEventListener('focus', () => show(i + 1)); a.addEventListener('click', () => { chosen = i + 1; show(chosen); }); });
  box.addEventListener('pointerleave', () => show(chosen)); box.addEventListener('focusout', () => show(chosen));
}

const q = (s: string) => document.querySelector<HTMLElement>(s), t = q('[data-tins]'), n = q('[data-names]'), r = q('[data-rate]');
if (r) rate(r);
ready.then(hero);
ready.then(() => { if (on() && t) tins(t); });
ready.then(() => { if (n) names(n); });
ready.then(() => { if (on()) topics(); });
