/* Zidne lajsne: the frame maker (works without motion too) and the scroll moment: four lengths meet at their mitres and become a frame. */
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const box = document.querySelector<HTMLElement>('[data-ram]');
const wall = box?.querySelector<HTMLElement>('[data-wall]');
if (box && wall) {
  const q = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!, wide = matchMedia('(min-width:1000px)');
  const val: Record<string, number> = {}, inputs = [...box.querySelectorAll<HTMLInputElement>('input[data-k]')];
  const num = (v: number) => String(Math.round(v * 100) / 100).replace('.', ',');
  const rams = (n: number) => `${n} ${n === 1 ? 'ram' : n < 5 ? 'rama' : 'ramova'}`;
  const small = wall.querySelectorAll('.fr').length;

  /** Fits n frames of w x h cm on the wall. As big as drawn (18 px per 10 cm on a computer), smaller only when they need more room. */
  function hang() {
    const { w, h, n } = val, d = wide.matches;
    const [room, tall, y, max, gapCm, label, mould, lap] = d ? [111, 33, 25.6, 0.18333, 30, 11, 7.5, 0] : [32.4, 12.6, 19.6, 0.07, 34.3, 6.6, 4.4, 4.6];
    const s = Math.min(max, room / (n * w + (n - 1) * gapCm), tall / h, (room - label) / w), W = w * s, H = h * s, p = W + gapCm * s, all = n * W + (n - 1) * gapCm * s;
    const set = { x: (d ? 72 : 19.5) - all / 2, y: y + (tall - H) / 2, w: W, h: H, p, f: Math.min(1, s / max, W / mould, H / mould) };
    // Room left of the first frame for the arrow (and on a computer the height in words).
    set.x = Math.max(set.x, d ? 16.5 : 3.3);
    for (const [k, v] of Object.entries(set)) wall!.style.setProperty(`--${k}`, v.toFixed(3));
    wall!.classList.toggle('low', !d && (W < lap + 1 || H < 5));
    while (wall!.querySelectorAll('.fr').length < n) {
      const all = wall!.querySelectorAll<HTMLElement>('.fr'), c = document.createElement('i'), b = document.createElement('b'), a = all[0];
      for (const { name, value } of a.attributes) if (name.startsWith('data-astro')) { c.setAttribute(name, value); b.setAttribute(name, value); }
      c.className = 'fr off'; c.style.setProperty('--i', String(all.length)); c.append(b); all[all.length - 1].after(c); void c.offsetWidth;
    }
    wall!.querySelectorAll('.fr').forEach((e, i) => e.classList.toggle('off', i >= n));
  }
  function paint() {
    const { w, h, n } = val, cm = 2 * (w + h), one = cm / 100, sum = `${num(one * n)} m`, t = q('[data-ram-sum]');
    q('[data-ram-w]').textContent = num(w); q('[data-ram-h]').textContent = num(h);
    t.textContent = sum; t.style.setProperty('--fit', String(Math.min(1, 6.3 / sum.length)));
    q('[data-ram-one]').textContent = `2 × (${num(w)} + ${num(h)}) = ${num(cm)} cm, to je ${num(one)} m po ramu. `;
    q('[data-ram-all]').textContent = `${rams(n)} × ${num(one)} m = ${sum}.`;
    box!.querySelectorAll<HTMLElement>('button[data-for]').forEach((b) => {
      const i = inputs.find((x) => x.dataset.k === b.dataset.for)!, v = val[b.dataset.for!];
      const end = Number(b.dataset.step) < 0 ? v <= Number(i.dataset.min) : v >= Number(i.dataset.max);
      if (end) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
    });
    hang();
  }
  const limit = (i: HTMLInputElement, v: number) => Math.min(Number(i.dataset.max), Math.max(Number(i.dataset.min), i.dataset.k === 'n' ? Math.round(v) : Math.round(v * 10) / 10));
  const read = (i: HTMLInputElement) => Number(i.value.replace(',', '.'));
  /** Digits, and for centimetres one decimal: 20,5. For a count 2,5 stays and is refused, it never turns into 25. */
  const clean = (i: HTMLInputElement) => i.value.replace(/\./g, ',').replace(/[^\d,]/g, '').replace(/^(\d*,\d?).*$/, '$1');
  // A number outside the limits is never swapped for another one: the last good frame stays on the wall, a line says what is possible.
  // On the way to 999 there was a 99, so the frame goes back to what it was before the typing (kept).
  const kept: Record<string, number> = {};
  const err = q('[data-err]'); let late = 0;
  const good = (i: HTMLInputElement) => i.value !== '' && !(i.dataset.k === 'n' && i.value.includes(',')) && read(i) === limit(i, read(i));
  const tell = () => {
    clearTimeout(late); const bad = inputs.filter((i) => !good(i)); if (bad.length) { bad.forEach((i) => (val[i.dataset.k!] = kept[i.dataset.k!])); paint(); }
    inputs.forEach((i) => (bad.includes(i) ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')));
    const t = bad[0] ? `${bad[0].dataset.name}: ${bad[0].dataset.k === 'n' && bad[0].value.includes(',') ? 'ceo broj ' : ''}od ${bad[0].dataset.min} do ${bad[0].dataset.max}${bad[0].dataset.unit}` : ''; if (err.textContent !== t) err.textContent = t;
    return bad[0];
  };
  const soon = () => { clearTimeout(late); if (inputs.every(good)) tell(); else late = window.setTimeout(tell, 700); };
  const show = (i: HTMLInputElement) => { i.value = num(val[i.dataset.k!]); size(i); };
  const size = (i: HTMLInputElement) => { i.style.setProperty('--c', String(Math.max(1, i.value.length))); i.parentElement!.classList.toggle('dec', i.value.length > 3); }; // 90,5 gets smaller figures, so it fits between the buttons
  inputs.forEach((i) => {
    const k = i.dataset.k!; val[k] = kept[k] = good(i) ? read(i) : Number(i.defaultValue); size(i);
    i.addEventListener('focus', () => i.select());
    i.addEventListener('input', () => { // while typing: only digits, the wall follows as soon as the number makes sense
      i.value = clean(i); size(i);
      if (good(i)) { val[k] = read(i); paint(); } soon();
    });
    i.addEventListener('blur', () => { if (good(i)) { kept[k] = val[k]; show(i); } tell(); });
    i.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') i.blur();
      const up = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0; if (!up) return;
      e.preventDefault(); val[k] = kept[k] = limit(i, val[k] + up); show(i); paint(); tell();
    });
  });
  box.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button[data-for]'); if (!b) return;
    const i = inputs.find((x) => x.dataset.k === b.dataset.for)!, st = Number(b.dataset.step), a = Math.abs(st), v = val[i.dataset.k!];
    val[i.dataset.k!] = kept[i.dataset.k!] = limit(i, (st > 0 ? Math.floor(v / a) + 1 : Math.ceil(v / a) - 1) * a); show(i); paint(); tell(); // to the next full 5
  });
  q('[data-ram-send]').addEventListener('click', (e) => {
    e.preventDefault(); const bad = tell(); if (bad) { bad.focus(); return; } const { w, h, n } = val;
    addToAsk('lajsne', `Zidne lajsne: ${rams(n)}, širina ${num(w)} cm, visina ${num(h)} cm, ukupno ${num((2 * (w + h) * n) / 100)} m`); goToAsk();
  });
  wide.addEventListener('change', hang); paint(); if (!inputs.every(good)) tell(); // the browser brought back what was typed before

  /* The moment: on every frame the top, right, bottom and left length are glued on; where they meet, the joint closes. Then the measures. */
  ready.then(() => scrollMoment(wall, (tl) => {
    const away = [{ y: '-3.4rem' }, { x: '3.4rem' }, { y: '3.4rem' }, { x: '-3.4rem' }];
    [...wall.querySelectorAll<HTMLElement>('.fr')].slice(0, small).forEach((f, i) => {
      const t0 = i * 0.55;
      tl.fromTo(f.querySelector('.whole'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, t0 + 1.62);
      f.querySelectorAll('.e').forEach((e, k) => tl
        .fromTo(e, { ...away[k], autoAlpha: 0 }, { x: 0, y: 0, duration: 0.7, ease: 'power2.inOut' }, t0 + k * 0.3)
        .to(e, { autoAlpha: 1, duration: 0.25 }, t0 + k * 0.3)
        .set(e, { autoAlpha: 0 }, t0 + 1.64));
    });
    tl.fromTo('.aw i', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6 }, 1.7).fromTo('.lw', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.1)
      .fromTo('.ah i', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8 }, 2).fromTo('.lh', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.6);
  }, wide.matches ? 'top 80%' : 'top 74%', wide.matches ? 'top 34%' : 'top 24%'));
}
