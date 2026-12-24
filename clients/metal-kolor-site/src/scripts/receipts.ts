/* Section 4: the slogan is written with a pen, then the till prints three reviews and the rating. Once, when it comes into view.
 * Times and curves of the prints: the approved video 4-recenzije.mp4. The pen: real strokes in writing order (receipts-strokes.json). */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';

ready.then(() => {
  const sec = document.querySelector<HTMLElement>('.rc');
  if (!sec) return;
  const desk = matchMedia('(min-width:1000px)').matches;
  const papers = sec.querySelector<HTMLElement>('.papers')!;
  // The swipe row can be reached and moved with the keyboard too.
  if (papers.scrollWidth > papers.clientWidth + 1 && !desk) papers.tabIndex = 0;
  if (!document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const IO = CustomEase.create('io', '0.65,0,0.35,1'), PAPER = CustomEase.create('paper', '0.4,0,0.6,1');
  const $ = (s: string) => [...sec.querySelectorAll<HTMLElement>(s)];

  // 1. The pen. Longer strokes take longer, but not in proportion, like a hand.
  const ink = $('.ink')[0], WRITE = 1.95;
  const write = gsap.timeline({ paused: true, onStart: () => { ink.setAttribute('mask', 'url(#rc-pen)'); sec.classList.add('go-ink'); }, onComplete: () => ink.removeAttribute('mask') });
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

  // The paper waits for the pen and for the slot to be in the window.
  let written = false, seen = false;
  const go = () => { if (written && seen) print.play(); };
  write.call(() => { written = true; go(); }, [], WRITE - 0.12);
  const sub = $('.sub');
  write.fromTo(sub, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: IO, immediateRender: true }, WRITE - 0.4);
  ScrollTrigger.create({ trigger: $('.slo')[0], start: 'top 68%', once: true, onEnter: () => write.play() });
  ScrollTrigger.create({ trigger: $('.slot')[0], start: 'top 78%', once: true, onEnter: () => { seen = true; go(); } });
  // Keyboard: whoever tabs in sees the finished section.
  sec.addEventListener('focusin', () => { write.progress(1); print.progress(1); }, { once: true });
});
