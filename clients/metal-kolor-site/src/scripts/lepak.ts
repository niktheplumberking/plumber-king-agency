/* /lepak-i-glet-masa/ : 1) three answers name one sack: the wrong one slides off, the right one slides in. 2) the photos of the five jobs open the way
 * each mass is spread. 3) the notched trowel draws its ridges across the edge with the scroll; at the end both are exactly the design. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const motion = () => document.documentElement.classList.contains('motion'), wide = matchMedia('(min-width:1000px)');

/* ---------- 1 which bag ----------
 * Every sentence below stands on this page (five jobs, questions) or on the approved stiropor page. No sentence for a combination = "Pozovite, pa ćemo vam reći."
 * The full list of combinations is the craftsman's to confirm. */
const CALL = 'Pozovite, pa ćemo vam reći.';
const ON = ['na beton', 'na malter', 'na gips ploče', 'na stare pločice'], AT = ['unutra', 'u kupatilu', 'napolju'];
type Bag = { label: string; title: string; no: [number[], number[]]; why: (b: number, p: number) => string; uz: (p: number) => string };
const BAGS: Bag[] = [
  { label: 'Lepak za<br>pločice', title: 'Lepak<br>za pločice', no: [[], []],
    why: (b, p) => (p === 2 ? 'Napolju pločicu greje sunce i hvata mraz. Zato lepak mora da bude elastičan i da na vreći piše da je za spoljnu upotrebu.' : b < 2 ? 'Drži keramiku na zidu i podu. Na beton, estrih i malter.' : b === 3 ? 'Drži keramiku na zidu i podu. Za napolju i preko starih pločica treba elastičan.' : ''),
    uz: (p) => (p === 2 ? 'Fug masa za spolja i nazubljena gletarica. Ispod pločica na terasi obično ide i hidroizolacija.' : p === 1 ? 'Fug masa i nazubljena gletarica. U uglovima i uz kadu ide silikon.' : 'Fug masa i nazubljena gletarica.') },
  { label: 'Glet<br>masa', title: 'Glet<br>masa', no: [[], [2]], why: (b, p) => (b < 3 && p === 0 ? 'Ravna zid pred krečenje. Na malter, beton i gips ploče. Obična glet masa je za unutra.' : ''), uz: () => '' },
  { label: 'Lepak za<br>stiropor<br>i vunu', title: 'Lepak za<br>stiropor<br>i vunu', no: [[], []], why: (b, p) => (b === 0 && p === 2 ? 'Drži ploče na fasadi. Na ciglu, blok i beton. Za vunu proverite da na vreći piše da je i za\u00a0vunu.' : ''), uz: (p) => (p === 2 ? 'Mrežica, tiplovi, podloga i završni malter.' : '') },
  { label: 'Masa za<br>nivelaciju', title: 'Masa za<br>nivelaciju', no: [[1, 2], []], why: (b, p) => (b === 0 && p < 2 ? 'Ravna pod pre pločica ili laminata. Na beton i estrih. Pod prvo mora biti čvrst i čist.' : ''), uz: () => 'Podloga. Pod prvo mora da bude čvrst, suv, čist i premazan podlogom, pa se onda sipa masa.' },
  { label: 'Fug<br>masa', title: 'Fug<br>masa', no: [[0, 1, 2, 3], []], why: (_, p) => (p === 1 ? 'Puni spojeve između pločica. Na zidu i na podu. U uglovima i uz kadu ide silikon.' : 'Puni spojeve između pločica. Na zidu i na podu.'), uz: (p) => (p === 1 ? 'Sanitarni silikon. Silikon ostaje elastičan.' : '') },
];
const sec = document.querySelector<HTMLElement>('[data-bags]')!, $ = <T extends HTMLElement>(s: string) => sec.querySelector<T>(s)!;
const [jobs, bases, places] = ['posao', 'podloga', 'mesto'].map((n) => [...sec.querySelectorAll<HTMLInputElement>(`input[name=${n}]`)]);
const at = (l: HTMLInputElement[]) => l.findIndex((r) => r.checked);
const sack = $('[data-sack]'), parts = [...sec.querySelectorAll<HTMLElement>('.res > *')];
let shown = 0, base = 0, sent = false;
const words = (): string[] => [...(at(jobs) === 4 ? [] : [ON[at(bases)]]), AT[at(places)]];
const line = () => `${BAGS[at(jobs)].title.replaceAll('<br>', ' ')}, ${words().join(', ')}.`;

/** An answer that cannot go with an earlier one is greyed out; if it was chosen, the first that fits takes its place. */
function fit() {
  const b = BAGS[at(jobs)], all = b.no[0].length === 4;
  bases.forEach((r, i) => (r.disabled = b.no[0].includes(i)));
  if (at(bases) >= 0) base = at(bases);
  if (all) bases.forEach((r) => (r.checked = false)); else bases[b.no[0].includes(base) ? bases.findIndex((r) => !r.disabled) : base].checked = true;
  const noOut = b.no[1].includes(2) || at(bases) === 2; // plasterboard does not go outside
  places[2].disabled = noOut; if (noOut && places[2].checked) places[0].checked = true;
}
function write() {
  const k = at(jobs), b = BAGS[k], p = at(places), why = b.why(at(bases), p), uz = why ? b.uz(p) : '', w = words();
  $('[data-title]').innerHTML = b.title; $('[data-title]').classList.toggle('tri', b.title.split('<br>').length > 2);
  $('[data-where]').innerHTML = w.map((x, i) => `<span>${x}${i < w.length - 1 ? ',' : ''}</span>`).join(' ');
  $('[data-why]').textContent = why || CALL; $('[data-with]').textContent = uz || CALL;
  $('[data-pics]').hidden = !(k === 0 && uz); $('[data-bag-call]').hidden = k === 0 && !!uz;
  $('[data-fug]').textContent = p === 2 ? 'Fug masa za spolja' : 'Fug masa';
}
const name = (k: number) => { shown = k; $('[data-label]').innerHTML = BAGS[k].label; };
let tl: gsap.core.Timeline | undefined;
function change() {
  fit(); $('[data-primer]').hidden = true; if (sent) addToAsk('vreca', line());
  const k = at(jobs), swap = k !== shown; // shown = the words on the sack right now
  if (!motion()) { write(); name(k); return; }
  tl?.kill(); tl = gsap.timeline();
  tl.to(parts, { opacity: 0, duration: 0.2, ease: 'sine.in' }, 0).call(write, [], 0.22).to(parts, { opacity: 1, duration: 0.45, ease: 'sine.out', stagger: 0.06 }, 0.3);
  // a full sack is heavy: it is pushed along the floor, out over the left edge, and the next one comes the same way
  const out = () => -(sack.getBoundingClientRect().width + sack.offsetLeft + Math.max(0, sec.querySelector('.stage')!.getBoundingClientRect().left) + 10);
  if (swap) tl.to(sack, { x: out, duration: 0.5, ease: 'power2.in' }, 0).call(name, [k], 0.51).to(sack, { x: 0, duration: 0.85, ease: 'power3.out' }, 0.54);
  else tl.to(sack, { x: 0, duration: 0.4, ease: 'power2.out' }, 0);
}
[...jobs, ...bases, ...places].forEach((r) => r.addEventListener('change', change));
$('[data-bag-send]').addEventListener('click', () => { sent = true; addToAsk('vreca', line()); goToAsk(); });
if (at(jobs) !== 0 || at(bases) !== 0 || at(places) !== 2) { if (at(jobs) < 0) jobs[0].checked = true; if (at(places) < 0) places[0].checked = true; fit(); write(); name(at(jobs)); $('[data-primer]').hidden = true; } // the browser kept the choice (back button)

/* ---------- 2 the five jobs ---------- */
const FROM: Record<string, string> = { up: 'inset(100% 0% 0% 0%)', down: 'inset(0% 0% 100% 0%)', right: 'inset(0% 100% 0% 0%)', pour: 'circle(0% at 50% 8%)' };
ready.then(() => {
  if (!motion()) return;
  const pics = [...document.querySelectorAll<HTMLElement>('[data-spread]')];
  pics.forEach((p, i) => gsap.fromTo(p, { clipPath: FROM[p.dataset.spread!] }, { clipPath: p.dataset.spread === 'pour' ? 'circle(130% at 50% 8%)' : 'inset(0% 0% 0% 0%)', duration: 1.2, delay: wide.matches ? i * 0.14 : 0, ease: 'power2.inOut', clearProps: 'clipPath',
    scrollTrigger: { trigger: wide.matches ? pics[0] : p.parentElement!, start: wide.matches ? 'top 75%' : 'top 82%', once: true } }));
});

/* ---------- 3 the trowel ---------- */
ready.then(() => {
  const [ridge, trowel] = [...document.querySelectorAll<HTMLElement>('[data-ridges] .jp')];
  if (!ridge || !trowel) return;
  // the mortar ends under the blade; at the very end the trowel runs a little past its place and comes back
  const back = () => -(trowel.offsetLeft + trowel.offsetWidth), edge = () => trowel.offsetLeft + trowel.offsetWidth * 0.5, over = () => Math.max(0, ridge.offsetWidth - edge());
  scrollMoment(ridge, (t) => {
    const lay = () => { const x = Number(gsap.getProperty(trowel, 'x')), w = ridge.offsetWidth, gone = t.progress() >= 0.855 ? 0 : Math.max(0, w - (edge() + x)); ridge.style.clipPath = gone ? `inset(-20% ${((gone / w) * 100).toFixed(2)}% -20% 0%)` : ''; };
    t.fromTo(trowel, { x: back }, { x: over, duration: 0.86, ease: 'sine.inOut' }, 0).to(trowel, { x: 0, duration: 0.14, ease: 'sine.inOut' }, 0.86);
    t.eventCallback('onUpdate', lay); lay();
  }, 'top 96%', 'top 52%');
});
