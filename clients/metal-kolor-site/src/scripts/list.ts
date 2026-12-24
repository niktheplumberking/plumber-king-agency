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
  const ticked = () => boxes.filter((b) => b.checked).map((b) => b.closest('li')!);
  let started = false;
  // Rebuilt when the window crosses 1000 px. Once started, a rebuild shows the finished picture.
  gsap.matchMedia().add({ wide: '(min-width:1000px)', phone: '(max-width:999.98px)' }, (c) => {
    if (started) return;
    const wide = c.conditions!.wide, cam = [...sec.querySelectorAll<SVGPathElement>('[data-c]')].filter((p) => p.getClientRects().length);
    // Desktop: the card passes quickly, so the corners are short and the pencil starts while they settle.
    const [move, bright, first, gap] = wide ? [0.6, 0.38, 0.35, 0.25] : [0.95, 0.72, 1.05, 0.46];
    const tl = gsap.timeline({ paused: true });
    cam.forEach((p) => {
      const [x, y] = p.dataset.c!.split(',').map(Number);
      tl.fromTo(p, { x: x * (wide ? 34 : 5), y: y * (wide ? 34 : 20) }, { x: 0, y: 0, duration: move, ease: 'sine.inOut', immediateRender: true }, 0)
        .fromTo(p, { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: 'sine.inOut', immediateRender: true }, bright);
    });
    ticked().forEach((li, i) => tl.call(() => li.classList.add('on'), [], first + i * gap));
    ScrollTrigger.create({ trigger: sec.querySelector('.items'), start: `clamp(top ${wide ? 92 : 82}%)`, once: true, onEnter: () => { started = true; tl.play(); } });
    return () => { if (started) ticked().forEach((li) => li.classList.add('on')); };
  });
});
