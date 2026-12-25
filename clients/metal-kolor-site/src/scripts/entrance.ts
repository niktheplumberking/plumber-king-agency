/* The approved entrance (round 3): design/motion/1-ulaz-*-v3.mp4. Times are the ones of the Figma timeline.
 * One rule above all: an object does not move while another layer still passes it. The roof waits for the door's edge. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
const IO = CustomEase.create('io', '0.65,0,0.35,1');
const OUT = CustomEase.create('out5', '0.22,1,0.36,1');
const ROOF = CustomEase.create('roof', '0.45,0,0.25,1');

const shown = (el: Element) => (el as HTMLElement).getClientRects().length > 0;
const $$ = (s: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(s)].filter(shown);

export function entrance(cover: HTMLElement | null): gsap.core.Timeline {
  const desk = matchMedia('(min-width:1000px)').matches;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const tl = gsap.timeline({ defaults: { ease: OUT } });
  let T = -0.46; // no door on this visit: the headline starts at once

  const heroRoof = $$('.hero .roof, .hero .roof-sh');
  if (cover) {
    const shutter = cover.querySelector<HTMLElement>('[data-shutter]')!, name = cover.querySelector<HTMLElement>('[data-name]')!;
    const roof = $$('[data-roof]', cover)[0], ground = name.querySelector('[data-ground]')!;
    const letters = [...name.querySelectorAll('[data-letter]')], tint = [...name.querySelectorAll('[data-tint]')];
    const vh = innerHeight, dur = desk ? 1.05 : 1, travel = vh + (desk ? 3 : 1.6) * rem;
    // The small roof sits on the name; its way to the hall's roof depends on the window height.
    const scale = desk ? 0.368 : 0.66;
    const nameTop = desk ? vh / 2 - 9.5 * rem : Math.min(vh / 2 - 6.4 * rem, 36 * rem); // tablets: above the hall's door, as on a phone
    const y0 = desk ? 13.1 * rem + (nameTop - 35.5 * rem) : 22.2 * rem + (nameTop - 35.8 * rem);
    const h = (desk ? 23.2 : 8.4) * rem, roofTop = (desk ? 14 : 10.4) * rem + y0 + (h * (1 - scale)) / 2;
    // The moment the door's lower edge is a few pixels above the roof.
    let p = 0; while (p < 1 && vh - travel * IO(p) > roofTop - 0.8 * rem) p += 0.005;
    T = 1.6 + p * dur;

    gsap.set(name, { opacity: 1 });
    tl.set(roof, { opacity: 1 }, 0.42); // not before it is drawn, else its two ends stand there as dots
    tl.fromTo(ground, { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: 0.55, ease: IO }, 0.05)
      .fromTo(letters, { y: 220 }, { y: 0, duration: 0.6, stagger: 0.0445 }, 0.6)
      .fromTo(roof, { y: y0, scale, transformOrigin: `50% ${h / 2}px` }, { y: 0, scale: 1, duration: 0.9, ease: ROOF, immediateRender: true }, T)
      .fromTo(roof, { '--r': 0 }, { '--r': 100, duration: 0.65, ease: IO, immediateRender: true }, 0.4)
      .fromTo(roof, { '--x': 0 }, { '--x': 1, duration: 0.9, ease: ROOF, immediateRender: true }, T) // wide windows: the slope runs on to the edges
      .fromTo(shutter, { y: 0 }, { y: -travel, duration: dur, ease: IO }, 1.6)
      .fromTo(tint, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'none' }, T - 0.12)
      .fromTo(letters, { y: 0 }, { y: 220, duration: 0.36, stagger: 0.016, ease: IO, immediateRender: false }, T + 0.12)
      .fromTo(ground, { scaleX: 1 }, { scaleX: 0, duration: 0.36, ease: IO, immediateRender: false }, T + 0.38)
      .set($$('.hero .roof'), { opacity: 1 }, T + 0.92).set(roof, { opacity: 0 }, T + 0.96)
      .fromTo($$('.hero .roof-sh'), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: IO }, T + 0.55)
      .fromTo($$('.hero .hall'), { scale: 1.06 }, { scale: 1, duration: 1.4 }, 1.6)
      .addLabel('open', T + 0.97);
  } else {
    if (heroRoof.length) gsap.set(heroRoof, { opacity: 1 });
    tl.addLabel('open', 0);
  }

  // Headline, then what supports it, then the button.
  $$('.h1 .ln > [data-in]').forEach((l, i) => tl.fromTo(l, { yPercent: 135, opacity: 1 }, { yPercent: 0, opacity: 1, duration: 0.87, immediateRender: true }, T + (desk ? 0.56 + Math.min(i, 1) * 0.12 : 0.54 + i * 0.11)));
  const rise = (els: HTMLElement[], at: number, y: number, d = 0.8, fade = 0.45) => els.forEach((el) => {
    tl.fromTo(el, { y }, { y: 0, duration: d, immediateRender: true }, at).fromTo(el, { opacity: 0 }, { opacity: 1, duration: fade, ease: IO, immediateRender: true }, at);
  });
  const lead = $$('.hero .lead'), rate = $$('.hero .rate');
  if (desk) rise(lead, T + 0.79, 3.4 * rem, 0.8, 0.6);
  const call = $$('.hero .callw');
  tl.fromTo(call, { scale: 0.94 }, { scale: 1, duration: 0.85, immediateRender: true }, T + (desk ? 0.92 : 0.84));
  rise(call, T + (desk ? 0.92 : 0.84), (desk ? 4.6 : 3.6) * rem, 0.85, 0.4);

  // The navigation comes last, from above, with its own small order. On later pages it is quicker.
  const N = cover ? T + (desk ? 1.47 : 1.29) : 0.45, up = (desk ? -18 : -14) * rem;
  const bar = $$('.hd-bar'), board = $$('.hd-board');
  tl.fromTo(bar, { y: up, opacity: 1 }, { y: 0, opacity: 1, duration: 0.65, immediateRender: true }, N)
    .fromTo(board, { y: up, opacity: 1 }, { y: 0, opacity: 1, duration: 0.65, immediateRender: true }, N + 0.1);
  $$('.hd [data-item]').forEach((el) => rise([el], N + Number(el.dataset.item!.split(',')[desk ? 0 : 1]) * 0.01, -1.5 * rem, 0.6));
  tl.fromTo($$('.hd .slog'), { clipPath: 'inset(0% 100% 0% 0%)', opacity: 1 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.8, ease: IO, immediateRender: true }, N + (desk ? 0.67 : 0.75));
  const end = N + (desk ? 1.5 : 1.25);
  const wiggle = { keyframes: [{ rotation: 14, duration: 0.1 }, { rotation: -12, duration: 0.12 }, { rotation: 8, duration: 0.11 }, { rotation: 0, duration: 0.12 }], ease: 'sine.inOut' };
  tl.to($$('.hero .ring svg'), wiggle, end);

  // From here CSS owns the header and the hero again.
  tl.call(() => {
    document.documentElement.classList.add('entered');
    gsap.set([...bar, ...board, ...$$('.hd [data-item], .hd .slog'), ...$$('.h1 .ln > [data-in]'), ...call, ...(desk ? lead : [])], { clearProps: 'transform,opacity,clipPath' });
    onScroll(desk, rem, desk ? [] : [...lead, ...rate]);
  }, [], end + 0.5);
  if (!desk) gsap.set([...lead, ...rate], { opacity: 0 });
  // The helper stands lower behind the pallets until the visitor scrolls (desktop).
  const man = $$('.hero [data-man]');
  if (desk) gsap.set(man, { y: 4.6 * rem });
  if ((window as any).__hold) { (window as any).__intro = tl; tl.pause(); } // for scripts/intro.cjs
  return tl;
}

/** What waits for the first scroll: the helper steps up and waves; on phones the text and rating under the door. */
function onScroll(desk: boolean, rem: number, later: HTMLElement[]) {
  const man = $$('.hero [data-man]')[0], pic = man?.querySelector('.mp');
  const wave = { keyframes: [{ rotation: -3.5, duration: 0.25 }, { rotation: 3, duration: 0.25 }, { rotation: -2, duration: 0.25 }, { rotation: 0, duration: 0.25 }], ease: 'sine.inOut' };
  if (man && pic) ScrollTrigger.create({
    trigger: man, start: 'top 72%', once: true,
    onEnter: () => { const t = gsap.timeline(); if (desk) t.to(man, { y: 0, duration: 0.65, ease: IO }); t.to(pic, wave, desk ? 1.05 : 0.2); },
  });
  later.forEach((el, i) => ScrollTrigger.create({
    trigger: el, start: 'clamp(top 92%)', once: true,
    onEnter: () => { gsap.fromTo(el, { y: 3.4 * rem, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: i * 0.12, ease: OUT, clearProps: 'transform,opacity' }); },
  }));
}
