/* Open or closed, by the shop's clock (Belgrade), whatever the visitor's phone says.
 *   [data-open]   "Otvoreno do 16 h" / "Zatvoreno, otvaramo u 7 h"      [data-dot] gets .off when closed
 *   [data-is-open] gets data-state="open|closed" and an "openstate" event, for the hanging sign. */
import { CLOSED_DAYS } from '../data/site';
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NAME = ['u nedelju', 'u ponedeljak', 'u utorak', 'u sredu', 'u četvrtak', 'u petak', 'u subotu'];
const SHORT = ['ned.', 'pon.', 'uto.', 'sre.', 'čet.', 'pet.', 'sub.'];
const HOURS: ([number, number] | null)[] = [null, [7, 16], [7, 16], [7, 16], [7, 16], [7, 16], [7, 13]];
export function shopState(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now).map((x) => [x.type, x.value]));
  const d = DAY.indexOf(p.weekday), t = Number(p.hour) + Number(p.minute) / 60, off = CLOSED_DAYS.includes(`${p.year}-${p.month}-${p.day}`), h = HOURS[d];
  if (off) return { open: false, text: 'Zatvoreno zbog praznika', short: 'Praznik', sub: 'danas zbog praznika', day: d };
  if (h && t >= h[0] && t < h[1]) return { open: true, text: `Otvoreno do ${h[1]} h`, short: `Otvoreno do ${h[1]} h`, sub: `danas do ${h[1]} h`, day: d };
  if (h && t < h[0]) return { open: false, text: `Zatvoreno, otvaramo u ${h[0]} h`, short: `Danas od ${h[0]} h`, sub: `otvaramo u ${h[0]} h`, day: d };
  let n = (d + 1) % 7; while (!HOURS[n]) n = (n + 1) % 7;
  const when = n === (d + 1) % 7 ? 'sutra' : NAME[n];
  return { open: false, text: `Zatvoreno, otvaramo ${n === (d + 1) % 7 ? 'sutra' : 'u ' + SHORT[n]} u 7 h`, short: `${n === (d + 1) % 7 ? 'Sutra' : SHORT[n][0].toUpperCase() + SHORT[n].slice(1)} od 7 h`, sub: `otvaramo ${when} u 7 h`, day: d };
}
function paint() {
  const s = shopState(); document.documentElement.classList.add('clock');
  document.querySelectorAll<HTMLElement>('[data-open]').forEach((e) => (e.textContent = s.text));
  document.querySelectorAll<HTMLElement>('[data-open-short]').forEach((e) => (e.textContent = s.short));
  document.querySelectorAll<HTMLElement>('[data-open-mini]').forEach((e) => (e.textContent = s.short.replace('Otvoreno do', 'Do'))); // the green dot says "open"
  document.querySelectorAll<HTMLElement>('[data-open-sub]').forEach((e) => (e.textContent = s.sub));
  document.querySelectorAll('[data-dot]').forEach((e) => e.classList.toggle('off', !s.open));
  document.querySelectorAll<HTMLElement>('[data-is-open]').forEach((e) => { e.dataset.state = s.open ? 'open' : 'closed'; });
}
paint(); setInterval(paint, 30000);
