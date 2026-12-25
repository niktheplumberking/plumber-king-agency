/** Tinting. Scroll moments: a river of white paint takes its shade on the way down; the note on the lid writes itself. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

// "Pošaljite broj nijanse": the form gets a line that waits for the number
document.querySelector('[data-ask-number]')?.addEventListener('click', (e) => {
  e.preventDefault(); addToAsk('nijansa', 'Broj nijanse: '); goToAsk();
  const t = document.querySelector<HTMLTextAreaElement>('[data-ask-msg]');
  if (t && t.value.includes('Broj nijanse: ')) { const i = t.value.lastIndexOf('Broj nijanse: ') + 14, e = t.value.indexOf('\n', i), at = e < 0 ? t.value.length : e; t.setSelectionRange(at, at); }
});

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  const wide = matchMedia('(min-width:1000px)').matches;
  const q = (s: string) => document.querySelector<HTMLElement>(s)!, all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  const once = (tl: gsap.core.Timeline, end: () => void) => tl.eventCallback('onComplete', () => { tl.scrollTrigger?.kill(false, true); end(); }); // done stays done

  // 1. The river: white paint lies over the approved picture and dissolves from the top down, so the pigment seems to run in.
  const river = q('[data-river]'), white = q('[data-white]'), red = all('[data-red]');
  river.classList.add('live');
  const s = { k: 0 };
  const flow = () => { const m = `linear-gradient(to bottom,transparent ${(s.k - 16).toFixed(1)}%,#000 ${s.k.toFixed(1)}%)`; white.style.webkitMaskImage = m; white.style.maskImage = m; };
  flow();
  scrollMoment(river, (tl) => {
    once(tl, () => { river.classList.remove('live'); gsap.set(red, { clearProps: 'opacity' }); });
    tl.fromTo(s, { k: 0 }, { k: 116, duration: 1, onUpdate: flow }, 0)
      .fromTo(red, { opacity: 0 }, { opacity: 1, duration: 0.1, stagger: 0.03 }, 0.87); // white words need the red paint under them
  }, wide ? 'top 35%' : 'top 40%', 'bottom 100%');

  // 2. The lid: three lines in marker, one after the other.
  const lid = q('[data-lid]'), lines = [...lid.children] as HTMLElement[];
  scrollMoment(lid, (tl) => {
    once(tl, () => gsap.set(lines, { clearProps: 'clipPath' }));
    lines.forEach((l, i) => tl.fromTo(l, { clipPath: 'inset(-20% 100% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)', duration: [0.9, 0.7, 1.2][i] }, [0, 1, 1.8][i]));
  }, 'top 80%', wide ? 'bottom 62%' : 'bottom 55%');
});
