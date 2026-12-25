/* Oluci: three measures show on the house and go to the form as one line (works without motion too).
 * Two scroll moments: the rain runs through the gutter and names every part, and the house gets measured. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const box = document.querySelector<HTMLElement>('[data-mereoluka]');
if (box) {
  const val: Record<string, number> = {}, txt = (n: number) => String(n).replace('.', ',');
  const corners = (n: number) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'ugao' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'ugla' : 'uglova'}`;
  const paint = (k: string) => { const o = box.querySelector(`[data-o="${k}"]`)!; o.textContent = k === 'ugl' ? corners(val[k]) : `${txt(val[k])} m`; o.classList.toggle('long', o.textContent.length > 4); };
  const light = (k: string, on: boolean) => box.querySelectorAll(`[data-l="${k}"],[data-n="${k}"]`).forEach((e) => e.classList.toggle('now', on));
  // A number outside the limits is never swapped for another one: the last good measure stays on the house, a line says what is possible.
  // On the way to 999 there was a 99, so the measure goes back to what it was before the typing (kept).
  const kept: Record<string, number> = {}, fields = [...box.querySelectorAll<HTMLInputElement>('input[data-m]')], err = box.querySelector<HTMLElement>('[data-err]')!; let late = 0;
  const good = (i: HTMLInputElement) => { const v = Number(i.value.replace(',', '.')); return /\d/.test(i.value) && (i.dataset.dec !== undefined || !i.value.includes(',')) && v >= Number(i.dataset.min) && v <= Number(i.dataset.max); };
  const tell = () => {
    clearTimeout(late); const bad = fields.filter((i) => !good(i)); bad.forEach((i) => { const k = i.dataset.m!; val[k] = kept[k]; paint(k); });
    fields.forEach((i) => (bad.includes(i) ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')));
    const t = bad[0] ? `${bad[0].dataset.name}: ${bad[0].dataset.dec === undefined && bad[0].value.includes(',') ? 'ceo broj ' : ''}od ${bad[0].dataset.min} do ${bad[0].dataset.max}${bad[0].dataset.unit}` : ''; if (err.textContent !== t) err.textContent = t;
    return bad[0];
  };
  const soon = () => { clearTimeout(late); if (fields.every(good)) tell(); else late = window.setTimeout(tell, 700); };
  fields.forEach((i) => {
    const k = i.dataset.m!, dec = i.dataset.dec !== undefined, min = Number(i.dataset.min), max = Number(i.dataset.max), step = Number(i.dataset.step);
    const read = () => Number(i.value.replace(',', '.')), limit = (v: number) => Math.min(max, Math.max(min, dec ? Math.round(v * 100) / 100 : Math.round(v)));
    const wide = () => i.style.setProperty('--c', String(Math.max(1, i.value.length))), show = () => { i.value = txt(val[k]); wide(); };
    if (good(i)) { val[k] = limit(read()); show(); } else { val[k] = Number(i.defaultValue); wide(); } kept[k] = val[k]; paint(k);
    i.closest('[data-val]')!.addEventListener('pointerdown', (e) => { if (e.target !== i) { e.preventDefault(); i.focus(); } }); // the whole box is the field
    i.addEventListener('focus', () => { i.select(); light(k, true); });
    i.addEventListener('blur', () => light(k, false));
    i.addEventListener('input', () => {
      i.value = i.value.replace(/\./g, ',').replace(/[^\d,]/g, '').replace(/(,.*),/g, '$1'); // 2,5 corners stay 2,5 and are refused, never 25
      wide(); if (good(i)) { val[k] = limit(read()); paint(k); } soon();
    });
    i.addEventListener('blur', () => { if (good(i)) { kept[k] = val[k]; show(); } tell(); });
    i.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') i.blur();
      const up = e.key === 'ArrowUp' ? step : e.key === 'ArrowDown' ? -step : 0; if (!up) return;
      e.preventDefault(); val[k] = kept[k] = limit(val[k] + up); show(); paint(k); tell();
    });
  });
  if (!fields.every(good)) tell(); // the browser brought back what was typed before
  box.querySelector('[data-oluk-send]')!.addEventListener('click', (e) => {
    e.preventDefault(); const bad = tell(); if (bad) { bad.focus(); return; }
    addToAsk('oluci', `Oluci: dužina strehe ${txt(val.duz)} m, broj uglova ${val.ugl}, visina do tla ${txt(val.vis)} m`); goToAsk();
  });
}

const D = '(min-width:1000px)', M = '(max-width:999.98px)';

/* the rain: from both ends of the gutter to the outlet, down the pipe and out. The picture is dry again at the end */
ready.then(() => {
  const s = document.querySelector<HTMLElement>('[data-rain]'); if (!s) return;
  gsap.matchMedia().add({ d: D, m: M }, (c) => {
    const d = c.conditions!.d, svg = s.querySelector<SVGSVGElement>(`[data-run="${d ? 'w' : 'm'}"]`)!;
    const paths = [...svg.querySelectorAll<SVGPathElement>('.w1')], shine = [...svg.querySelectorAll<SVGPathElement>('.w2')], drops = [...svg.querySelectorAll<SVGCircleElement>('[data-drop]')];
    // [path, drop, from, how long]
    const runs = d ? [[0, 0, 0, 3], [1, 1, 1.4, 1.6], [2, 0, 3, 2.4]] : [[0, 0, 0.6, 1], [1, 1, 0, 1.6], [2, 0, 1.6, 2.6]];
    const end = d ? 5.4 : 4.2;
    scrollMoment(s, (tl) => {
      tl.fromTo(svg.querySelector('[data-water]'), { visibility: 'visible' }, { visibility: 'visible', duration: 0.01 }, 0);
      runs.forEach(([p, k, at, len]) => {
        const L = paths[p].getTotalLength(), pos = { t: 0 }, drop = drops[k], move = () => { const q = paths[p].getPointAtLength(pos.t * L); gsap.set(drop, { attr: { cx: q.x, cy: q.y } }); };
        tl.fromTo([paths[p], shine[p]], { strokeDashoffset: 1010 }, { strokeDashoffset: 0, duration: len }, at);
        tl.fromTo(pos, { t: 0 }, { t: 1, duration: len, onUpdate: move, immediateRender: false }, at);
        if (p < 2) tl.fromTo(drop, { visibility: 'visible', opacity: 0 }, { visibility: 'visible', opacity: 1, duration: 0.08 }, at);
        tl.to([paths[p], shine[p]], { strokeDashoffset: -1010, duration: len * 0.5 }, end - (p < 2 ? 0.6 : 0) + (p < 2 ? 0 : 0.1));
      });
      tl.to(drops[1], { opacity: 0, duration: 0.05 }, runs[1][2] + runs[1][3]).to(drops[0], { opacity: 0, duration: 0.05 }, end - 0.05);
      svg.querySelectorAll<SVGGElement>('[data-part]').forEach((g) => {
        const t = Number(g.dataset.t);
        tl.fromTo(g.querySelector('circle'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.18 }, t)
          .fromTo(g.querySelector('.ld'), { strokeDashoffset: -1010 }, { strokeDashoffset: 0, duration: 0.3 }, t + 0.1)
          .fromTo(s.querySelector(`[data-name="${g.dataset.part}"]`), { opacity: 0 }, { opacity: 1, duration: 0.25 }, t + 0.25);
      });
    }, d ? 'top 60%' : 'top 65%', d ? 'bottom 95%' : 'bottom 78%');
  });
});

/* the house gets measured: corner, along the gutter to the other corner, then down to the ground */
ready.then(() => {
  const s = document.querySelector<HTMLElement>('[data-house]'); if (!s) return;
  gsap.matchMedia().add({ d: D, m: M }, (c) => {
    const d = c.conditions!.d, svg = s.querySelector<SVGSVGElement>(d ? '.v2' : '.v1')!, n = (k: string) => s.querySelector(`[data-n="${k}"]`);
    scrollMoment(s.querySelector('.p1')!, (tl) => {
      const draw = (k: string, times: number[][]) => svg.querySelectorAll(`[data-l="${k}"] path`).forEach((p, i) => tl.fromTo(p, { strokeDasharray: '1010 1010', strokeDashoffset: 1010 }, { strokeDashoffset: 0, duration: times[i][1] }, times[i][0]));
      const [a, b] = svg.querySelectorAll('[data-l="ugl"] circle');
      tl.fromTo(a, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.2 }, 0).fromTo(b, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.2 }, 2.1);
      draw('duz', [[0.15, 0.15], [0.3, 0.2], [0.5, 1.3], [1.8, 0.2], [2, 0.15]]);
      draw('vis', [[2.4, 0.1], [2.5, 0.8], [3.3, 0.1]]);
      tl.fromTo(n('duz'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.95).fromTo(n('ugl'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.2).fromTo(n('vis'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.9);
    }, d ? 'top 75%' : 'top 80%', d ? 'bottom 100%' : 'bottom 62%');
  });
});
