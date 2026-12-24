/* Section 4: the slogan is written with a pen and the till prints three reviews and the rating. Once.
 * Order and curves of the prints: the approved video 4-recenzije.mp4. The pen: real strokes in writing order (receipts-strokes.json).
 * Both follow the clock or the scroll, whichever is further: a visitor who scrolls fast never sees an empty slot. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';

/** Plays tl from the moment el passes `from` (part of the window height). `at` = [place of el, the least that is done by then] on the way up. */
function drive(tl: gsap.core.Timeline, el: Element, from: number, at: [number, number][], begin: () => void) {
  const top = at[0][0], low = at[at.length - 1][0], end = tl.duration();
  const st = ScrollTrigger.create({ trigger: el, start: `top ${top * 100}%`, end: `top ${low * 100}%` });
  let now = 0;
  const tick = (_: number, ms: number) => {
    if (!st.progress && !now) return;
    const place = top - (top - low) * st.progress, i = Math.max(1, at.findIndex(([y]) => y <= place + 1e-4)), [y0, t0] = at[i - 1], [y1, t1] = at[i];
    const want = t0 + (t1 - t0) * gsap.utils.clamp(0, 1, (y0 - place) / (y0 - y1)), dt = Math.min(ms, 50) / 1000;
    if (!now) begin();
    if (place <= from) now += dt;
    if (want > now) now += (want - now) * (1 - Math.exp(-dt / 0.09)); // catches up softly, no jump
    if (end - now < 0.004) { now = end; gsap.ticker.remove(tick); }
    tl.time(now);
  };
  gsap.ticker.add(tick);
  return () => gsap.ticker.remove(tick);
}

ready.then(() => {
  const sec = document.querySelector<HTMLElement>('.rc');
  if (!sec) return;
  const wide = matchMedia('(min-width:1000px)'), papers = sec.querySelector<HTMLElement>('.papers')!;
  // The swipe row (phones, tablets) can be reached and moved with the keyboard too.
  const tab = () => { if (wide.matches) papers.removeAttribute('tabindex'); else papers.tabIndex = 0; };
  tab(); wide.addEventListener('change', tab);
  if (!document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  let begun = false;
  // Turning the tablet: not begun yet = built again for the new layout, begun = simply finished.
  gsap.matchMedia().add({ desk: '(min-width:1000px)', phone: '(max-width:999.98px)' }, (c) => {
    if (begun) { sec.classList.add('go-ink', 'done'); sec.querySelector('.ink')!.removeAttribute('mask'); return; }
    return show(sec, !!c.conditions!.desk, () => { begun = true; });
  });
});

function show(sec: HTMLElement, desk: boolean, begin: () => void) {
  const IO = CustomEase.create('io', '0.65,0,0.35,1'), PAPER = CustomEase.create('paper', '0.4,0,0.6,1');
  const $ = (s: string) => [...sec.querySelectorAll<HTMLElement>(s)];

  // 1. The pen. Longer strokes take longer, but not in proportion, like a hand.
  const ink = $('.ink')[0], WRITE = 1.2;
  const write = gsap.timeline({ paused: true, onComplete: () => ink.removeAttribute('mask') });
  const pens = [...sec.querySelectorAll<SVGElement>('.pen')], WORD_ENDS = [5, 10, 23]; // last stroke of Kod, nas, kupuju
  const len = pens.map((p) => Number(p.dataset.l) || 0), raw = len.map((l) => (l ? l ** 0.55 : 7));
  const k = WRITE / (raw.reduce((n, d) => n + d, 0) + WORD_ENDS.length * 8);
  let t = 0;
  pens.forEach((p, i) => {
    const duration = raw[i] * k;
    // +30: the round pen tip stays hidden until its stroke begins
    if (len[i]) write.fromTo(p, { strokeDashoffset: len[i] + 30 }, { strokeDashoffset: 0, duration, ease: 'sine.inOut', immediateRender: true }, t);
    else write.fromTo(p, { scale: 0 }, { scale: 1, duration, ease: 'sine.out', immediateRender: true }, t);
    t += duration + (WORD_ENDS.includes(i) ? 8 * k : 0);
  });

  // 2. The till. Every paper keeps one steady speed curve and is cut off at the slot.
  const feeds = $('.papers .feed').sort((a, b) => a.offsetLeft - b.offsetLeft);
  const print = gsap.timeline({ paused: true, onComplete: () => {
    sec.classList.add('done');
    gsap.set($('.paper,.rate,.sub,.all,.src'), { clearProps: 'transform,opacity' });
  } });
  const feed = (el: Element, at: number, duration: number) =>
    print.fromTo(el, { yPercent: -101, y: 0 }, { yPercent: 0, y: 0, duration, ease: PAPER, immediateRender: true }, at);
  const fade = (els: HTMLElement[], at: number, y = 0) => {
    print.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: IO, immediateRender: true }, at);
    if (y) print.fromTo(els, { y }, { y: 0, duration: 0.7, ease: 'power3.out', immediateRender: true }, at);
  };
  feeds.forEach((f, i) => {
    const at = [0, 0.35, 0.7][i];
    feed(f.querySelector('.paper')!, at, 1.08);
    print.fromTo(f.querySelectorAll('.st path'), { scale: 0 }, { scale: 1, duration: 0.3, stagger: 0.07, ease: 'power2.out', immediateRender: true }, at + 0.78);
  });
  if (desk) feed($('.rate .paper')[0], 0.96, 1.12); else fade($('.rate'), 1.5);
  fade($('.all'), desk ? 2.05 : 1.7, 16);
  fade($('.src'), desk ? 2.3 : 1.95);

  write.fromTo($('.sub'), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: IO, immediateRender: true }, WRITE - 0.4);
  const printed = desk ? 2.08 : 1.78, stops = [
    drive(write, $('.slo')[0], 0.88, [[0.92, 0], [0.4, write.duration()]], () => { begin(); ink.setAttribute('mask', 'url(#rc-pen)'); sec.classList.add('go-ink'); }),
    drive(print, $('.slot')[0], 0.84, [[0.92, 0], [0.5, printed], [0.25, print.duration()]], begin),
  ];
  // Keyboard: whoever tabs in sees the finished section.
  const finish = () => { stops.forEach((f) => f()); begin(); sec.classList.add('go-ink'); write.progress(1); print.progress(1); };
  sec.addEventListener('focusin', finish, { once: true });
  return () => { stops.forEach((f) => f()); sec.removeEventListener('focusin', finish); };
}
