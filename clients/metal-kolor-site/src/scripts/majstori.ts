/** Za majstore: the example list writes itself in the field, the craftsman's words light up with the scroll, "Pošaljite spisak" opens the list. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ready } from './site';
import { scrollMoment } from './motion';
import { goToAsk } from './ask';

document.querySelectorAll('[data-to-list]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); goToAsk(); }));

/* ---------- 3. the list ---------- */
const sec = document.querySelector<HTMLElement>('[data-ask]')!, ex = sec.querySelector<HTMLElement>('[data-example]')!, words = ex.querySelector('span')!, full = words.textContent!;
let pen: gsap.core.Tween | null = null;
sec.classList.add('writing');
const hint = () => { pen?.kill(); words.textContent = full; sec.classList.remove('writing'); }; // from now on a grey hint, nobody takes it for their own list
sec.querySelector('[data-form]')!.addEventListener('focusin', hint, { once: true });

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  if (sec.classList.contains('writing')) {
    const d = { n: 0 }; words.textContent = '';
    ScrollTrigger.create({ trigger: ex.parentElement, start: 'clamp(top 72%)', once: true, onEnter: () => {
      if (!sec.classList.contains('writing')) return;
      pen = gsap.to(d, { n: full.length, duration: 2.4, ease: 'none', onUpdate: () => { words.textContent = full.slice(0, Math.round(d.n)); }, onComplete: () => ex.classList.add('blink') });
    } });
  }
  /* ---------- 5. the review ---------- */
  const q = document.querySelector<HTMLElement>('[data-quote]')!;
  const split = SplitText.create(q, { type: 'words', aria: 'none' });
  scrollMoment(q, (tl) => {
    tl.fromTo(split.words, { opacity: 0.3 }, { opacity: 1, duration: 1, stagger: 0.35 });
    tl.eventCallback('onComplete', () => { gsap.delayedCall(0.05, () => { if (tl.progress() < 1) return; tl.scrollTrigger?.kill(false, true); tl.kill(); split.revert(); }); }); // read once is read: the text stays lit
  }, 'top 80%', 'bottom 68%');
});
