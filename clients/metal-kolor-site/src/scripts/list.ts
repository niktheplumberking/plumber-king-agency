/** The list on the cardboard (section 9): camera corners find focus, ticks are written one by one, the list goes to Viber and to the enquiry. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ready } from './site';
import { addToAsk, goToAsk } from './ask';

const sec = document.querySelector<HTMLElement>('#spisak')!;
const boxes = [...sec.querySelectorAll<HTMLInputElement>('[data-tick]')];
const send = sec.querySelector<HTMLElement>('[data-list-send]')!, say = sec.querySelector<HTMLElement>('[data-list-say]')!;
const viber = send.tagName === 'A';
const text = () => { const t = boxes.filter((b) => b.checked).map((b) => b.value); return t.length ? `Spisak: ${t.join(', ')}` : ''; };
let added = false;

/** Must run inside the click: Safari only allows the clipboard there. The old way covers http and older browsers. */
function copy(t: string): Promise<boolean> {
  const old = () => {
    const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* not allowed */ } a.remove(); send.focus({ preventScroll: true }); return ok;
  };
  return navigator.clipboard?.writeText ? navigator.clipboard.writeText(t).then(() => true, old) : Promise.resolve(old());
}

boxes.forEach((b) => b.addEventListener('change', () => {
  b.closest('li')!.classList.add('on');
  if (added) addToAsk('spisak', text());
  say.textContent = '';
}));

send.addEventListener('click', () => {
  const t = text(); addToAsk('spisak', t); added = true;
  if (!viber) { goToAsk(); return; }
  if (!t) { say.textContent = 'Otvaramo Viber. Pošaljite nam sliku spiska.'; return; }
  copy(t).then((ok) => { say.innerHTML = ok ? 'Spisak je kopiran. Nalepite ga u poruku na Viberu.<span class="d"> Dodat je i u upit na dnu stranice.</span>' : 'Spisak je dodat u upit na dnu stranice.'; });
});

ready.then(() => {
  if (!document.documentElement.classList.contains('motion')) return;
  sec.classList.add('live');
  const cam = [...sec.querySelectorAll<SVGPathElement>('[data-c]')].filter((c) => c.getClientRects().length), wide = matchMedia('(min-width:1000px)').matches;
  const tl = gsap.timeline({ paused: true });
  cam.forEach((c) => {
    const [x, y] = c.dataset.c!.split(',').map(Number);
    tl.fromTo(c, { x: x * (wide ? 34 : 5), y: y * (wide ? 34 : 20) }, { x: 0, y: 0, duration: 0.95, ease: 'sine.inOut', immediateRender: true }, 0)
      .fromTo(c, { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: 'sine.inOut', immediateRender: true }, 0.72);
  });
  boxes.filter((b) => b.checked).forEach((b, i) => tl.call(() => b.closest('li')!.classList.add('on'), [], 1.05 + i * 0.46));
  ScrollTrigger.create({ trigger: sec.querySelector('.items'), start: 'clamp(top 82%)', once: true, onEnter: () => tl.play() });
});
