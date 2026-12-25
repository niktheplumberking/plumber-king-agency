/* Sobna vrata: three measures and the side of the hinges go to the form as one line (works without motion too).
 * Two scroll moments: the tape measures the opening, and the room gets finished up to the door. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const inputs = [...document.querySelectorAll<HTMLInputElement>('input[data-mera]')], out = document.querySelector<HTMLElement>('[data-mere]'), side = document.querySelector<HTMLElement>('[data-strana]');
if (inputs.length && out && side) {
  const val: Record<string, number> = {};
  const limit = (i: HTMLInputElement, v: number) => Math.min(Number(i.dataset.max), Math.max(Number(i.dataset.min), Math.round(v * 10) / 10));
  const read = (i: HTMLInputElement) => Number(i.value.replace(',', '.'));
  const txt = (v: number) => String(v).replace('.', ',');
  const sum = () => `${txt(val.w)} × ${txt(val.h)} × ${txt(val.d)} cm`, door = () => `${document.querySelector<HTMLInputElement>('input[name=sarke]:checked')?.value ?? 'leva'} vrata`;
  const paint = () => { out.textContent = sum(); side.textContent = door(); out.parentElement!.classList.toggle('long', `${sum()}${door()}`.length > 26); };
  // A number outside the limits is never swapped for another one: the last good measure stays, a line says what is possible.
  // On the way to 999 there was a 99, so the measure goes back to what it was before the typing (kept).
  const kept: Record<string, number> = {};
  const err = document.querySelector<HTMLElement>('[data-mere-err]')!; let late = 0;
  const good = (i: HTMLInputElement) => i.value !== '' && read(i) === limit(i, read(i));
  const tell = () => {
    clearTimeout(late); const bad = inputs.filter((i) => !good(i)); if (bad.length) { bad.forEach((i) => (val[i.dataset.mera!] = kept[i.dataset.mera!])); paint(); }
    inputs.forEach((i) => (bad.includes(i) ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid')));
    const t = bad[0] ? `${bad[0].dataset.name}: od ${bad[0].dataset.min} do ${bad[0].dataset.max} cm` : ''; if (err.textContent !== t) err.textContent = t;
    return bad[0];
  };
  const soon = () => { clearTimeout(late); if (inputs.every(good)) tell(); else late = window.setTimeout(tell, 700); };
  const wide = (i: HTMLInputElement) => i.style.setProperty('--c', String(Math.max(1, i.value.length)));
  const light = (k: string, on: boolean) => document.querySelectorAll(`[data-tape] .lb[data-on="${k}"]`).forEach((e) => e.classList.toggle('now', on));
  inputs.forEach((i) => {
    const k = i.dataset.mera!, show = () => { i.value = txt(val[k]); wide(i); };
    val[k] = kept[k] = good(i) ? read(i) : Number(i.defaultValue); wide(i);
    i.closest('[data-val]')!.addEventListener('pointerdown', (e) => { if (e.target !== i) { e.preventDefault(); i.focus(); } }); // the whole box is the field
    i.addEventListener('focus', () => { i.select(); light(k, true); });
    i.addEventListener('blur', () => light(k, false));
    i.addEventListener('input', () => { i.value = i.value.replace(/\./g, ',').replace(/[^\d,]/g, '').replace(/^(\d*,\d?).*$/, '$1'); wide(i); if (good(i)) { val[k] = read(i); paint(); } soon(); });
    i.addEventListener('blur', () => { if (good(i)) { kept[k] = val[k]; show(); } tell(); });
    i.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') i.blur();
      const up = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0; if (!up) return;
      e.preventDefault(); val[k] = kept[k] = limit(i, val[k] + up); show(); paint(); tell();
    });
  });
  document.querySelectorAll<HTMLInputElement>('input[name=sarke]').forEach((r) => r.addEventListener('change', () => { r.closest('[role=radiogroup]')!.classList.add('picked'); paint(); }));
  document.querySelector('[data-mere-send]')!.addEventListener('click', (e) => { e.preventDefault(); const bad = tell(); if (bad) { bad.focus(); return; } addToAsk('vrata', `Sobna vrata: ${sum()}, ${door()}`); goToAsk(); });
  paint(); if (!inputs.every(good)) tell(); // the browser brought back what was typed before
}

/* the tape: down from the lintel to the floor, then across, then into the depth of the wall */
ready.then(() => {
  const t = document.querySelector<HTMLElement>('[data-tape]'); if (!t) return;
  const q = (s: string) => t.querySelector(s), line = (s: string, from: string) => [q(s), { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'sine.inOut' }] as const;
  gsap.matchMedia().add({ d: '(min-width:1000px)', m: '(max-width:999.98px)' }, (c) => {
    const d = c.conditions!.d;
    scrollMoment(t, (tl) => {
      const [a, b, e] = line('.hh', 'inset(0% 0% 100% 0%)'); tl.fromTo(a, b, { ...e, duration: 1 }, 0).fromTo(q('.lh'), { autoAlpha: 0, x: d ? -20 : -10 }, { autoAlpha: 1, x: 0, duration: 0.35 }, 0.55);
      const [f, g, h] = line('.ww', 'inset(0% 100% 0% 0%)'); tl.fromTo(f, g, { ...h, duration: 0.7 }, 1).fromTo([q('.d1'), q('.d2')], { clipPath: 'inset(-1rem 100% -1rem 0%)' }, { clipPath: 'inset(-1rem 0% -1rem 0%)', duration: 0.6 }, 1.25).fromTo(q('.lw'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 1.45);
      const [i, j, k] = line('.dd', 'inset(0% 100% 0% 0%)'); tl.fromTo(i, j, { ...k, duration: 0.4 }, 1.85).fromTo(q('.ld'), { autoAlpha: 0, x: d ? -16 : -8 }, { autoAlpha: 1, x: 0, duration: 0.35 }, 2.05);
    }, 'top 70%', d ? 'bottom 100%' : 'bottom 80%');
  });
});

/* the room: every finished job lights up its part of the room; the door is the last one */
ready.then(() => {
  const s = document.querySelector<HTMLElement>('[data-room]'); if (!s) return;
  gsap.matchMedia().add({ d: '(min-width:1000px)', m: '(max-width:999.98px)' }, (c) => {
    const d = c.conditions!.d, steps = s.querySelectorAll('.st li');
    scrollMoment(d ? s : s.querySelector('.room')!, (tl) => {
      tl.fromTo(s.querySelector('.veil'), { visibility: 'visible', xPercent: 8 }, { visibility: 'visible', xPercent: 101, duration: 6, ease: 'none' }, 0);
      steps.forEach((e, i) => tl.fromTo(e, { opacity: i ? 0.22 : 1 }, { opacity: 1, duration: 0.6 }, i * 0.95 + 0.1));
    }, d ? 'top 60%' : 'top 62%', d ? (innerHeight > 1.4 * s.offsetHeight ? 'top 25%' : 'bottom 92%') : 'top 12%');
  });
});
