/** Paint for wood, metal and concrete. Scroll moment: a brush runs along three bare boards and leaves stain, varnish and paint.
 *  "Four things": the choices write one sentence that goes into the enquiry. */
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const form = document.querySelector<HTMLFormElement>('[data-four]')!;
const words = form.querySelector<HTMLElement>('[data-w]')!, meters = form.querySelector<HTMLElement>('[data-m]')!;
const sizes = [...form.querySelectorAll<HTMLInputElement>('[data-size]')];
const val = (n: string) => form.querySelector<HTMLInputElement>(`[name=${n}]:checked`)!.value;
/** Empty is fine (the size is not a must). A size that cannot be is left out of the sentence and a line says what is possible. */
const good = (x: HTMLInputElement) => { const s = x.value.trim().replace(/[.,]$/, ''), n = Number(s.replace(',', '.')); return !s || (n >= 0.1 && n <= Number(x.dataset.max)); };
const err = form.querySelector<HTMLElement>('[data-err]')!; let late = 0;
function tell() {
  clearTimeout(late); const bad = sizes.filter((x) => !good(x));
  sizes.forEach((x) => (bad.includes(x) ? x.setAttribute('aria-invalid', 'true') : x.removeAttribute('aria-invalid')));
  const t = bad[0] ? `${bad[0].dataset.name}: od 0,1 do ${bad[0].dataset.max} m` : ''; if (err.textContent !== t) err.textContent = t;
  return bad[0];
}
function write() {
  const now = val('sada').toLowerCase();
  const [d, v] = sizes.map((x) => (good(x) ? x.value : '').trim().replace(/[.,]$/, ''));
  words.textContent = `${val('sta')}, ${val('gde').toLowerCase()}, ${now === 'ništa' ? 'ništa na površini' : now}${d || v ? ',' : ''}`;
  words.parentElement!.classList.toggle('long', words.textContent.length > 27);
  meters.textContent = d && v ? `${d} × ${v} m` : d ? `dužina ${d} m` : v ? `visina ${v} m` : '';
}
form.addEventListener('change', write);
sizes.forEach((x) => x.addEventListener('input', () => {
  // digits and one comma
  const c = x.value.replace(/\./g, ',').replace(/[^\d,]/g, '').replace(/,(?=.*,)/g, '');
  if (c !== x.value) x.value = c;
  write(); clearTimeout(late); if (sizes.every(good)) tell(); else late = window.setTimeout(tell, 700);
}));
sizes.forEach((x) => x.addEventListener('blur', tell));
const send = (e: Event) => { e.preventDefault(); write(); const bad = tell(); if (bad) { bad.focus(); return; } addToAsk('farbanje', `${words.textContent} ${meters.textContent}`.trim()); goToAsk(); };
form.addEventListener('submit', send);
form.querySelector('[data-send]')!.addEventListener('click', send);
write(); tell(); // the browser may bring back earlier choices

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  const raws = [...document.querySelectorAll<HTMLElement>('[data-raw]')].filter((x) => x.getClientRects().length);
  if (!raws.length) return;
  raws[0].closest('.s')!.classList.add('live');
  // The edge of a brush stroke: bristles of unequal length. x = how far the brush got, in % of the board.
  const N = 22, bristle = raws.map((_, b) => Array.from({ length: N + 1 }, (_, i) => Math.sin(i * 2.4 + b * 1.7) * 1.6 + Math.sin(i * 5.1 + b) * 1.1 - (i % 2) * 1.8));
  const edge = (el: HTMLElement, b: number, x: number) => {
    const p = bristle[b].map((k, i) => `${Math.max(0, x + k).toFixed(2)}% ${((i / N) * 100).toFixed(1)}%`);
    el.style.clipPath = `polygon(100% 0,${p.join()},100% 100%)`;
  };
  const wide = raws[0].closest('[data-boards]');
  const run = (els: HTMLElement[], at: Element, start: string, end: string) => scrollMoment(at, (tl) => {
    tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); els.forEach((x) => (x.style.visibility = 'hidden')); }); // painted stays painted
    els.forEach((el, i) => {
      const s = { x: -6 }, b = raws.indexOf(el);
      edge(el, b, s.x);
      tl.fromTo(s, { x: -6 }, { x: 106, duration: 1, onUpdate: () => edge(el, b, s.x) }, i * 0.45);
    });
  }, start, end);
  if (wide) run(raws, wide, 'top 62%', 'bottom 92%'); // one after the other
  else raws.forEach((el) => run([el], el, 'top 78%', 'top 32%')); // phone: each board in its turn
});
