/** The counter (section 10): the roof is drawn from both eaves to the ridge, the photo moves a little inside its frame. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';
import { SCRUB } from './motion';

const sec = document.querySelector<HTMLElement>('#o-nama')!;
ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  gsap.registerPlugin(CustomEase);
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize), view = sec.querySelector('[data-view]');
  let started = false;
  // Rebuilt when the window crosses 1000 px. Once started, a rebuild shows the finished roof.
  gsap.matchMedia().add({ wide: '(min-width:1000px)', phone: '(max-width:999.98px)' }, (c) => {
    const wide = c.conditions!.wide;
    // A slow drift for as long as the picture is in the window, not a moment with an end: that is why it does not use span().
    // The room left above and below the picture is small on purpose: nothing but wood and white may show at its edges.
    gsap.fromTo(sec.querySelector('.move'), { y: () => (wide ? -3.6 : -1.3) * rem() }, {
      y: () => (wide ? 3 : 0.6) * rem(), ease: 'none', scrollTrigger: { trigger: view, start: 'top bottom', end: 'bottom top', scrub: SCRUB, invalidateOnRefresh: true },
    });
    if (started) return;
    const roof = [...sec.querySelectorAll<SVGPathElement>('[data-roof]')].filter((p) => p.closest('svg')!.getClientRects().length);
    const tl = gsap.timeline({ paused: true });
    // One path, drawn from both ends, so the ridge stays one clean corner.
    roof.forEach((p, i) => {
      const L = p.getTotalLength(), svg = p.closest('svg')!, unit = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width;
      // The slopes run on far past the window: the drawing starts at the window's edges.
      const o = { v: Math.max(0, 1 - (innerWidth / 2 * unit + 20) / (p.getBBox().width / 2)) }, set = () => { const a = (L / 2) * o.v; p.style.strokeDasharray = o.v >= 1 ? '' : `${a} ${L - 2 * a} ${a} 0`; };
      set(); tl.to(o, { v: 1, duration: 1.15, ease: CustomEase.create('io', '0.65,0,0.35,1'), onUpdate: set }, i * 0.16);
    });
    ScrollTrigger.create({ trigger: view, start: 'clamp(top 80%)', once: true, onEnter: () => { started = true; tl.play(); } });
    return () => { tl.kill(); roof.forEach((p) => (p.style.strokeDasharray = '')); };
  });
});
