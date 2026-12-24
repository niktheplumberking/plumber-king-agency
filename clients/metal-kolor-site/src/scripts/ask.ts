/** Things the visitor picked on the page travel to the enquiry form at the end.
 *  addToAsk('nijanse', 'Fasada Terakota, ...') adds or replaces one line; goToAsk() scrolls to the form (#upit).
 *  The form's textarea has [data-ask-msg]. Once the visitor typed in it, their text is never touched, only added to. */
import { getLenis } from './motion';
const KEY = 'mk-upit';
const read = (): Record<string, string> => { try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; } };
function paint() {
  const t = document.querySelector<HTMLTextAreaElement>('[data-ask-msg]'); if (!t) return;
  const auto = Object.values(read()).join('\n'), old = t.dataset.auto || '';
  if (old && t.value.includes(old)) t.value = t.value.replace(old, auto); else if (auto) t.value = t.value ? `${t.value}\n${auto}` : auto;
  t.dataset.auto = auto; t.dispatchEvent(new Event('input', { bubbles: true }));
}
export function addToAsk(key: string, line: string) {
  const d = read(); if (line) d[key] = line; else delete d[key];
  try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch { /* private mode: only this page */ }
  paint();
}
export function clearAsk() { try { sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ } }
export function goToAsk() {
  const f = document.querySelector<HTMLElement>('#upit'); if (!f) { location.href = '/kontakt/'; return; }
  const l = getLenis(); if (l) l.scrollTo(f, { offset: -90 }); else f.scrollIntoView();
  document.querySelector<HTMLElement>('[data-ask-msg]')?.focus({ preventScroll: true });
}
if (typeof document !== 'undefined') paint();
