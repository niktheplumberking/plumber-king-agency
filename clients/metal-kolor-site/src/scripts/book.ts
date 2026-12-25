/* The review book on the counter. A page is turned like a real one: it swings around the spine, its free edge goes up first and comes down last
 * (the leaf is made of narrow strips, each a little further round than the one before), it darkens where it turns from the light and throws a
 * shadow on the pages under it. It turns by itself when a page has lain open for 5 seconds; it waits under the mouse, under keyboard focus, out of
 * view, in a hidden tab and after the pause button. Reduced motion: only by hand, without the turn. */
import gsap from 'gsap';
import { ready } from './site';

const TURN = 1.45, REST = 5 - TURN, BEND = 62;
const book = document.querySelector<HTMLElement>('[data-book]');
if (book) {
  const q = <T extends HTMLElement>(s: string) => book.querySelector<T>(s)!;
  const list = q('[data-pages]'), pages = [...list.children] as HTMLElement[], turner = q('[data-turner]'), ctl = q('[data-ctl]'), hold = q<HTMLButtonElement>('[data-hold]');
  const wide = matchMedia('(min-width:1000px)'), moves = () => document.documentElement.classList.contains('motion');
  let two = wide.matches, at = 0;                                    // two pages open, or one; at = which spread or page
  let tl: gsap.core.Tween | null = null, wish = 0, fingers = 0;
  const count = () => (two ? pages.length / 2 : pages.length), turn = (i: number) => (i + count()) % count();
  const left = (i: number) => (two ? pages[i * 2] : null), right = (i: number) => (two ? pages[i * 2 + 1] : pages[i]);
  const open = (l: HTMLElement | null, r: HTMLElement) => pages.forEach((p) => { p.classList.toggle('L', p === l); p.classList.toggle('R', p === r); });
  const make = (c: string) => { const e = document.createElement('div'); e.className = c; return e; };

  /** The leaf: strips inside each other, so each one starts where the one before ends. Front = a right page, back = the left page behind it. */
  function leaf(front: HTMLElement, back: HTMLElement | null) {
    const W = right(at).offsetWidth, n = two ? 13 : 10, w = W / n, lap = 2; // lap: each strip reaches 2 px over the next, so no gap shows
    const root = make('leaf'), strips: HTMLElement[] = [], darks: [HTMLElement, HTMLElement][] = [];
    // shade of one strip: an even coat and a ramp on top, so the light runs on from strip to strip without steps
    const shade = (x: number) => { const d = make('dark'); d.style.cssText = `left:${-x}px;width:${w + lap}px;--x:${x}px;--w:${W}px`; d.append(make('coat'), make('coat ramp')); return d; };
    const page = (of: HTMLElement | null, x: number, ctrl: boolean, dark: HTMLElement) => {
      const p = of ? (of.cloneNode(true) as HTMLElement) : make(pages[0].className); p.classList.remove('L', 'R'); p.style.left = `${x}px`; p.style.width = `${W}px`;
      if (ctrl) { const c = ctl.cloneNode(true) as HTMLElement; c.style.left = `${ctl.offsetLeft - right(at).offsetLeft}px`; p.append(c); }
      p.append(dark);
      return p;
    };
    let into = root;
    for (let i = 0; i < n; i++) {
      const s = make('strip'), f = make('face'), b = make('face b'), fd = shade(-i * w), bd = shade((i + 1) * w + lap - W);
      s.style.width = `${w}px`; s.style.left = i ? `${w}px` : '0';
      f.append(page(front, -i * w, true, fd)); b.append(page(back, (i + 1) * w + lap - W, false, bd));
      s.append(f, b); into.append(s); into = s; strips.push(s); darks.push([fd, bd]);
    }
    const cl = make('cast l'), cr = make('cast'); turner.replaceChildren(cl, cr, root);
    const turned: number[] = [];
    /** p: 0 = lies on the right, 1 = lies on the left */
    return (p: number) => {
      const base = 180 * p, bend = BEND * Math.sin(2 * Math.PI * p) * (p < 0.5 ? 1 : 0.8);
      let a = base - bend * 0.42;
      strips.forEach((s, i) => {
        const step = bend / (strips.length - 1), r = i ? step : Math.max(0, Math.min(180, a));
        if (i) a += step; else a = r;
        // never through the page it lies on
        const over = a > 180 ? a - 180 : a < 0 ? a : 0; a -= over;
        s.style.transform = `rotateY(${-(r - over)}deg)`;
        turned[i] = a;
      });
      // light at the edges between the strips: the mean of the two that meet there
      const dark = turned.map((v) => { const u = Math.sin((v * Math.PI) / 180); return [0.34 * u * u, 0.42 * u]; }), mid = (i: number, f: number) => ((dark[Math.max(0, i - 1)][f] + dark[Math.min(dark.length - 1, i)][f]) / 2);
      darks.forEach(([f, b], i) => {
        const set = (d: HTMLElement, l: number, r: number) => { const lo = Math.min(l, r), [c, k] = [...d.children] as HTMLElement[]; c.style.opacity = String(lo); k.style.opacity = String((Math.max(l, r) - lo) / (1 - lo)); k.style.transform = l > r ? 'scaleX(-1)' : ''; };
        set(f, mid(i, 0), mid(i + 1, 0)); set(b, mid(i + 1, 1), mid(i, 1));
      });
      cr.style.opacity = String(p < 0.5 ? Math.sin(Math.PI * Math.min(1, p * 2)) * 0.55 + 0.35 * (1 - p * 2) * Math.min(1, p * 14) : 0);
      cl.style.opacity = String(p > 0.5 ? Math.sin(Math.PI * (p * 2 - 1)) * 0.8 : 0);
    };
  }
  const done = () => { open(left(at), right(at)); turner.replaceChildren(); tl = null; if (wish) { const w = wish; wish = 0; go(w); } else plan(); };
  function go(way: number) {
    if (tl) { wish = way; tl.timeScale(3); return; } // a quick second press: this page hurries, then the next one goes
    const to = turn(at + way);
    if (!moves()) { at = to; open(left(at), right(at)); return; }
    clock.pause();
    const [a, b] = way > 0 ? [at, to] : [to, at], draw = leaf(right(a), left(b)), d = { p: way > 0 ? 0 : 1 };
    draw(d.p); open(left(a), right(b)); at = to;
    tl = gsap.to(d, { p: way > 0 ? 1 : 0, duration: two ? TURN : TURN * 0.86, ease: 'sine.inOut', onUpdate: () => draw(d.p), onComplete: done });
  }

  // the paper of the leaf, ready before the first turn
  const paper = Promise.all(['--pr', '--pl'].map((v) => { const i = new Image(); i.src = book.style.getPropertyValue(v).replace(/^url\(|\)$/g, ''); return i.decode().catch(() => {}); }));

  /* ---------- by itself ---------- */
  let set = false, seen = false, over = false, focus = false, held = false;
  const clock = gsap.delayedCall(REST, () => go(1)).pause();
  const runs = () => moves() && set && seen && !over && !focus && !held && !document.hidden;
  function plan() { list.setAttribute('aria-live', runs() ? 'off' : 'polite'); if (runs() && !tl) clock.restart(true); else clock.pause(); }

  book.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { over = true; plan(); } });
  book.addEventListener('pointerleave', () => { if (over) { over = false; plan(); } });
  book.addEventListener('focusin', (e) => { focus = (e.target as HTMLElement).matches(':focus-visible'); plan(); });
  book.addEventListener('focusout', () => { focus = false; plan(); });
  document.addEventListener('visibilitychange', plan);
  new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; plan(); }, { threshold: 0.45 }).observe(book);
  book.querySelectorAll<HTMLElement>('[data-ctl] [data-turn]').forEach((b) => b.addEventListener('click', () => { list.setAttribute('aria-live', 'polite'); go(Number(b.dataset.turn)); }));
  hold.addEventListener('click', () => {
    held = !held; hold.setAttribute('aria-pressed', String(held)); hold.setAttribute('aria-label', held ? 'Pustite listanje' : 'Zaustavite listanje'); plan();
  });
  // a finger pushes the page over
  let x = 0, y = 0;
  book.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; fingers = e.touches.length; }, { passive: true });
  book.addEventListener('touchend', (e) => { const t = e.changedTouches[0], dx = t.clientX - x; if (fingers === 1 && Math.abs(dx) > 45 && Math.abs(dx) > 1.6 * Math.abs(t.clientY - y)) go(dx < 0 ? 1 : -1); }, { passive: true });
  wide.addEventListener('change', () => { tl?.kill(); tl = null; wish = 0; turner.replaceChildren(); two = wide.matches; at = two ? Math.floor(at / 2) : at * 2; open(left(at), right(at)); plan(); });

  turner.inert = true; ctl.hidden = false;
  open(left(at), right(at));
  ready.then(() => { if (!moves()) hold.hidden = true; paper.then(() => { set = true; plan(); }); });
}
