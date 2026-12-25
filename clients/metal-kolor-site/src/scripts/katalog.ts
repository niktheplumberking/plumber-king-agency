/** Page Katalog: the sign in the hero, the wall of problems, the index of groups, and what moves with the scroll. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';
import { stay } from './katalog-stay';
import { scrollMoment, getLenis } from './motion';
import { addToAsk, goToAsk } from './ask';
import './katalog-ask';

gsap.registerPlugin(CustomEase); CustomEase.create('io', '0.65,0,0.35,1');
const moves = () => document.documentElement.classList.contains('motion');
const wide = matchMedia('(min-width:1000px)');
const shown = (e: Element) => e.getClientRects().length > 0;

/* ---------- 1. the sentence on the sign ---------- */
{
  const hero = document.querySelector<HTMLElement>('[data-kat-hero]')!;
  const MAP = JSON.parse(hero.dataset.map!) as Record<string, [string, string][]>;
  const cards = [...hero.querySelectorAll<HTMLElement>('[data-card]')], say = hero.querySelector<HTMLElement>('[data-card-say]')!;
  let job = 'fasadu', need = 'stiropor', shut: (() => void) | null = null;

  /** The new word turns up in the tile, the old one leaves upwards. */
  function word(box: HTMLElement, t: string) {
    const el = box.querySelector<HTMLElement>('[data-word]')!; if (el.textContent === t) return;
    const old = el.cloneNode(true) as HTMLElement; old.removeAttribute('id'); old.removeAttribute('data-word'); old.setAttribute('aria-hidden', 'true');
    el.parentElement!.querySelectorAll('[aria-hidden]').forEach((x) => x.remove());
    el.textContent = t; if (!moves()) return;
    old.style.cssText = 'position:absolute;left:0;top:0'; el.after(old);
    gsap.fromTo(old, { yPercent: 0 }, { yPercent: -100, duration: 0.5, ease: 'io', onComplete: () => old.remove() });
    gsap.fromTo(el, { yPercent: 100 }, { yPercent: 0, duration: 0.5, ease: 'io', clearProps: 'transform' });
  }
  function card() {
    const id = MAP[job].find(([n]) => n === need)![1], next = cards.find((c) => c.dataset.card === id)!, prev = cards.find((c) => c.classList.contains('on'))!;
    if (next === prev) return;
    cards.forEach((c) => { c.classList.remove('on', 'out'); gsap.killTweensOf(c); c.style.clipPath = ''; });
    next.classList.add('on'); say.textContent = next.querySelector('strong')!.textContent!;
    if (!moves()) return;
    prev.classList.add('out');
    gsap.fromTo(next, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, delay: 0.1, ease: 'io', immediateRender: true, clearProps: 'clipPath', onComplete: () => prev.classList.remove('out') });
  }
  hero.querySelectorAll<HTMLElement>('[data-pick]').forEach((box) => {
    const isJob = box.dataset.pick === 'job', btn = box.querySelector('button')!, list = box.querySelector('ul')!;
    let at = 0, typed = '', typeT = 0;
    const words = () => (isJob ? Object.keys(MAP) : MAP[job].map(([n]) => n)), now = () => (isJob ? job : need);
    const mark = (i: number) => { at = i; [...list.children].forEach((li, k) => { li.classList.toggle('at', k === i); if (k === i) btn.setAttribute('aria-activedescendant', li.id); }); };
    const close = () => { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant'); shut = null; };
    const open = () => {
      shut?.(); shut = close;
      list.replaceChildren(...words().map((w, i) => { const li = document.createElement('li'); li.id = `${list.id}-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', String(w === now())); li.textContent = w; li.addEventListener('pointerenter', () => mark(i)); li.addEventListener('click', () => { take(i); btn.focus({ preventScroll: true }); }); return li; }));
      list.hidden = false; btn.setAttribute('aria-expanded', 'true'); mark(words().indexOf(now()));
    };
    const take = (i: number) => {
      const w = words()[i]; close(); if (w === now()) return;
      word(box, w);
      if (isJob) { job = w; need = MAP[job][0][0]; word(hero.querySelector('[data-pick=need]')!, need); } else need = w;
      card();
    };
    btn.addEventListener('click', () => (list.hidden ? open() : close()));
    btn.addEventListener('keydown', (e) => {
      const n = words().length, k = e.key;
      if (list.hidden) { if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); open(); } return; }
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); mark((at + (k === 'ArrowDown' ? 1 : n - 1)) % n); }
      else if (k === 'Home' || k === 'End') { e.preventDefault(); mark(k === 'Home' ? 0 : n - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); take(at); }
      else if (k === 'Escape') { e.preventDefault(); close(); } else if (k === 'Tab') close();
      else if (k.length === 1) { clearTimeout(typeT); typed += k.toLowerCase(); typeT = window.setTimeout(() => (typed = ''), 700); const i = words().findIndex((w) => w.startsWith(typed)); if (i >= 0) mark(i); }
    });
  });
  document.addEventListener('pointerdown', (e) => { if (shut && !(e.target as Element).closest('[data-pick]')) shut(); });
}

/* ---------- 3. problems: the one you open changes places with the one that was open ---------- */
{
  const ls = document.querySelector<HTMLElement>('[data-problems] .ls')!, items = [...ls.children] as HTMLElement[];
  const btn = (li: HTMLElement) => li.querySelector('button')!, home = items.find((li) => li.dataset.home === '0')!;
  const warm = () => ls.classList.add('warm'); // the other pictures load when a hand comes near
  ls.addEventListener('pointerenter', warm, { once: true }); ls.addEventListener('focusin', warm, { once: true }); ls.addEventListener('touchstart', warm, { once: true, passive: true });
  /** A name in a place that was made for another one: as large as the place allows. */
  const fit = () => items.forEach((li) => {
    const b = btn(li); b.style.fontSize = ''; if (li.classList.contains('open') || li.dataset.slot === li.dataset.home) return;
    const max = parseFloat(getComputedStyle(b).maxWidth); b.style.maxWidth = 'none'; const w = b.getBoundingClientRect().width; b.style.maxWidth = '';
    if (w > max) b.style.fontSize = `calc(var(--fs)*${(max / w).toFixed(3)})`;
  });
  items.forEach((li) => btn(li).addEventListener('click', () => {
    if (li.classList.contains('open')) return;
    warm(); ls.classList.add('moved');
    const was = items.find((x) => x.classList.contains('open'))!;
    items.forEach((x) => { x.classList.remove('back'); x.classList.toggle('open', x === li); btn(x).setAttribute('aria-expanded', String(x === li)); x.dataset.slot = x.dataset.home; });
    if (li !== home) { home.dataset.slot = li.dataset.home; li.dataset.slot = '0'; }
    was.classList.add('back'); if (home !== was && li !== home) home.classList.add('back');
    fit();
    const top = li.querySelector('.band')!.getBoundingClientRect().top; // phone: the answer opens above or below the thumb, bring it into view
    if (top < 90 || top > innerHeight * 0.6) { const y = scrollY + top - innerHeight * 0.22, l = getLenis(); if (l) l.scrollTo(y, { duration: 0.8 }); else scrollTo(0, y); }
  }));
  wide.addEventListener('change', fit);
}

/* ---------- 4. groups ---------- */
{
  const sec = document.querySelector<HTMLElement>('[data-groups]')!, rows = [...sec.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const list = sec.querySelector<HTMLElement>('[data-list]')!, form = sec.querySelector<HTMLFormElement>('[data-find]')!, inp = form.querySelector('input')!, say = sec.querySelector<HTMLElement>('[data-find-say]')!;
  const picked = () => rows.filter((r) => r.getAttribute('aria-pressed') === 'true').map((r) => r.dataset.group!);
  const line = () => { const p = picked(); return p.length ? `Grupe: ${p.join(', ')}` : ''; };
  let sent = false, h = 0;
  const draw = () => {
    const p = picked(); list.replaceChildren(...p.flatMap((t, i) => { const s = document.createElement('span'); s.textContent = t + (i < p.length - 1 ? ',' : ''); return [s, ' ']; }));
    if (sent) addToAsk('grupe', line());
    if (sec.offsetHeight !== h) { h = sec.offsetHeight; ScrollTrigger.refresh(); }
  };
  h = sec.offsetHeight;
  rows.forEach((r) => r.addEventListener('click', () => { r.setAttribute('aria-pressed', String(r.getAttribute('aria-pressed') !== 'true')); draw(); }));
  sec.querySelector('[data-groups-send]')!.addEventListener('click', (e) => { e.preventDefault(); sent = true; addToAsk('grupe', line()); goToAsk(); });

  const short = inp.placeholder, hint = () => { inp.placeholder = wide.matches ? inp.dataset.long! : short; }; hint(); wide.addEventListener('change', hint);
  const flat = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  /** Same word in another form still counts: "lajsna", "oluk", "stiropora". */
  const same = (hay: string, q: string) => flat(hay).split(/[\s,]+/).some((w) => w.startsWith(q) || (q.length > 3 && (w.startsWith(q.slice(0, -1)) || (w.length > 3 && q.startsWith(w)))));
  const find = () => {
    const q = flat(inp.value).split(/\s+/).filter(Boolean), hit = q.length ? rows.filter((r) => q.every((x) => same(r.dataset.k!, x))) : [];
    rows.forEach((r) => r.closest('.row')!.classList.toggle('dim', !!hit.length && !hit.includes(r)));
    sec.classList.toggle('none', !!q.length && !hit.length);
    return { q, hit };
  };
  inp.addEventListener('input', find);
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const { q, hit } = find();
    if (!q.length) { inp.focus(); return; }
    say.textContent = hit.length ? hit.map((r) => r.dataset.group).join(', ') : 'Za tačan artikal pozovite.';
    if (!hit.length) return;
    const r = hit[0].getBoundingClientRect();
    hit[0].focus({ preventScroll: true });
    if (r.top < 100 || r.bottom > innerHeight - 100) { const l = getLenis(); if (l) l.scrollTo(hit[0], { offset: -innerHeight * 0.4, duration: 0.9 }); else hit[0].scrollIntoView({ block: 'center' }); }
  });
}

/* ---------- what moves with the scroll ---------- */
ready.then(() => {
  if (!moves()) return;
  // 2. the four words are painted, storey after storey
  document.querySelectorAll<HTMLElement>('[data-word].t2,[data-word].t3,[data-word].t4,[data-word].t5').forEach((w) =>
    scrollMoment(w, (tl) => { stay(tl); tl.fromTo(w, { clipPath: 'inset(-5% 100% -5% 0%)' }, { clipPath: 'inset(-5% 0% -5% 0%)', duration: 1, ease: 'sine.inOut' }); }, 'top 96%', 'top 52%'));
  // 8. foam, silicone and thinner run out of their tools
  document.querySelectorAll<HTMLElement>('[data-bead]').forEach((b) => {
    if (!shown(b)) return;
    const from = b.dataset.bead === 'right' ? 'inset(-10% 100% -10% 0%)' : 'inset(-10% 0% -10% 100%)';
    scrollMoment(b, (tl) => { stay(tl); tl.fromTo(b, { clipPath: from }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: 1, ease: 'sine.inOut' }); }, 'top 92%', 'top 42%');
  });
  // 6. wallpaper unrolls, strip after strip, once
  const strips = [...document.querySelectorAll<HTMLElement>('[data-strip]')].filter(shown);
  gsap.set(strips, { clipPath: 'inset(0% -10% 100% 0%)' });
  ScrollTrigger.create({ trigger: '[data-strips]', start: 'top 88%', once: true, onEnter: () => { gsap.fromTo(strips, { clipPath: 'inset(0% -10% 100% 0%)' }, { clipPath: 'inset(0% -10% -10% 0%)', duration: 0.95, ease: 'power2.out', stagger: 0.09, clearProps: 'clipPath' }); } });
  // 7. the measure lines draw themselves, once
  const lines = [...document.querySelectorAll<SVGPathElement>('[data-measure] path')].filter(shown);
  gsap.set(lines, { strokeDasharray: '1000 1010', strokeDashoffset: 1000 });
  ScrollTrigger.batch(lines, { start: 'top 78%', once: true, onEnter: (l) => { gsap.to(l, { strokeDashoffset: 0, duration: 0.9, ease: 'io', stagger: 0.08, clearProps: 'strokeDasharray,strokeDashoffset' }); } });
});
