/* /bager-usluge-ruma/: the price sentence, the laser line, the string between the stakes. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

/* ---------- the sentence ---------- */
const price = document.querySelector<HTMLElement>('[data-price]');
if (price) {
  const rows = [...price.querySelectorAll<HTMLElement>('[data-row]')], say = price.querySelector<HTMLElement>('[data-price-say]')!;
  const radio = (r: HTMLElement) => r.querySelector<HTMLInputElement>('input:checked')!;
  // "Zemlja je ne znam" is not a sentence: with an unknown in it the message becomes a short list.
  const sentence = () => rows.some((r) => radio(r).value === 'ne znam') ? `${rows.map((r) => `${r.dataset.name}: ${radio(r).value}`).join(', ')}.` : rows.map((r) => `${r.querySelector('legend')!.textContent} ${radio(r).value}${r.dataset.end}`).join(' ');
  const line = () => `${sentence()} Koliko bi to koštalo?`;
  let added = false, run: gsap.core.Timeline | undefined;
  const was = new Map(rows.map((r) => [r, radio(r)]));
  const things = () => [...price.querySelectorAll<HTMLElement>('.o, .w, .foot')], place = () => new Map(things().map((e) => { const b = e.getBoundingClientRect(); return [e, { x: b.left, y: b.top }]; }));
  rows.forEach((r) => r.addEventListener('change', () => {
    const now = radio(r), before = was.get(r)!; was.set(r, now);
    say.textContent = sentence(); if (added) addToAsk('iskop', line());
    if (!document.documentElement.classList.contains('motion') || now === before) return;
    // Where everything stood a moment ago, then one smooth move to the new places. The new word is rolled out in the sentence.
    run?.progress(1).kill(); things().forEach((e) => e.removeAttribute('style'));
    const tl = run = gsap.timeline({ defaults: { lazy: false } });
    before.checked = true; const old = place(); now.checked = true; const next = place(), chosen = now.closest<HTMLElement>('.o')!;
    things().forEach((e) => {
      if (e === chosen) return;
      const x = old.get(e)!.x - next.get(e)!.x, y = old.get(e)!.y - next.get(e)!.y;
      if (e.contains(before)) tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'sine.inOut', clearProps: 'opacity' }, 0.15);
      else if (Math.abs(x) + Math.abs(y) > 1) tl.fromTo(e, { x, y }, { x: 0, y: 0, duration: 0.55, ease: 'power3.inOut', clearProps: 'transform' }, 0);
    });
    tl.fromTo(chosen, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% -12% 0% 0%)', duration: 0.55, ease: 'power3.inOut', clearProps: 'clipPath' }, 0);
  }));
  price.querySelector('[data-price-send]')!.addEventListener('click', (e) => { e.preventDefault(); added = true; addToAsk('iskop', line()); goToAsk(); });
}
document.querySelector('[data-ask-digger]')?.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); });

/* ---------- scroll moments ---------- */
ready.then(() => {
  const wide = () => matchMedia('(min-width:1000px)').matches;
  // The laser finds the staff.
  document.querySelectorAll('[data-beam]').forEach((b) => scrollMoment(b.closest('section')!, (tl) => { tl.fromTo(b, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'sine.inOut' }); }, 'top 62%', 'top 8%'));
  // The string goes from stake to stake; each task comes up as the string gets there.
  const root = document.querySelector<HTMLElement>('[data-string]'); if (!root) return;
  const steps = gsap.utils.toArray<HTMLElement>('[data-step]', root), d = wide();
  scrollMoment(root, (tl) => {
    root.querySelectorAll('[data-pull]').forEach((p) => {
      const phone = p.getAttribute('data-pull') === 'only-m';
      tl.fromTo(p, { strokeDasharray: '1 1', strokeDashoffset: phone ? 0.72 : 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0, duration: 1 }, 0);
    });
    const at = d ? [0.14, 0.38, 0.62, 0.82] : [0.36, 0.52, 0.68, 0.82];
    steps.forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: 'sine.inOut' }, at[i]));
  }, d ? 'top 55%' : 'top 60%', d ? 'bottom 100%' : 'bottom 92%');
});
