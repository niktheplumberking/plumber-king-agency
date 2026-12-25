/** Things the visitor picked on the page travel to the enquiry form at the end.
 *  addToAsk('nijanse', 'Fasada Terakota, ...') adds or replaces one line; goToAsk() scrolls to the form (#upit).
 *  The form's textarea has [data-ask-msg]. Once the visitor typed in it, their text is never touched, only added to. */
import { getLenis } from './motion';
const KEY = 'mk-upit';
type Lines = Record<string, string>;
let mem: Lines = {}; // for a browser that forbids storage: only this page
const read = (): Lines => { try { const d = JSON.parse(sessionStorage.getItem(KEY) || '{}'); return d && typeof d === 'object' && !Array.isArray(d) ? Object.fromEntries(Object.entries(d).filter(([, v]) => typeof v === 'string')) as Lines : {}; } catch { return { ...mem }; } };
const save = (d: Lines) => { mem = d; try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch { /* see mem */ } };
const box = () => document.querySelector<HTMLTextAreaElement>('[data-ask-msg]');
/** What stands in the message now, per key: `auto` = as stored, `text` = as it stands there, `orig` = as the page wrote it. */
const shown: Record<string, { auto: string; text: string; orig: string }> = {};
const head = (l: string) => l.slice(0, (l.indexOf(':') + 1) || 12); // "Uz stiropor:" tells the lines apart
/* A line that already stands there is not added again: after a reload the browser puts the old message back itself. */
const base = (l: string) => l.replace(/[.\s]+$/, '');
let painting = false;
function paint(d = read()) {
  const t = box(); if (!t) return;
  let v = t.value;
  for (const k of new Set([...Object.keys(shown), ...Object.keys(d)])) {
    const was = shown[k], auto = d[k] ?? '';
    if (was?.auto === auto) continue;
    // Words the visitor added behind the line stay: "Uz stiropor: Lepak" + ", 5 džakova"
    const extra = was && was.text !== was.orig && was.text.startsWith(base(was.orig)) ? was.text.slice(base(was.orig).length) : '';
    const text = auto && extra ? base(auto) + extra : auto;
    if (was && v.split('\n').includes(was.text)) v = v.split('\n').flatMap((l) => (l === was.text ? (text ? [text] : []) : [l])).join('\n');
    else if (text && !v.split('\n').includes(text)) v = v ? `${v}\n${text}` : text;
    if (text) shown[k] = { auto, text, orig: auto }; else delete shown[k];
  }
  if (v === t.value) return;
  t.value = v; painting = true; t.dispatchEvent(new Event('input', { bubbles: true })); painting = false;
}
/** The visitor edits the message: a changed line travels on as they left it, a deleted one does not come back. */
function edited() {
  const t = box(); if (!t || painting) return;
  const lines = t.value.split('\n'), d = read();
  for (const [k, s] of Object.entries(shown)) {
    if (lines.includes(s.text)) continue;
    const now = lines.find((l) => l.startsWith(head(s.orig)));
    if (now) { s.text = s.auto = now; d[k] = now; } else { delete shown[k]; delete d[k]; }
  }
  save(d);
}
export function addToAsk(key: string, line: string) {
  const d = read(); if (/: $/.test(line) && d[key]?.startsWith(line)) return; // "Broj nijanse: 4711" is already there
  if (line) d[key] = line; else delete d[key];
  paint({ ...d });
  const now = shown[key]; if (now) d[key] = now.auto = now.text; // with the visitor's own words, so the next page has them too
  save(d);
}
export function clearAsk() { try { sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ } }
export function goToAsk() {
  const f = document.querySelector<HTMLElement>('#upit'); if (!f) { location.href = '/kontakt/'; return; }
  const l = getLenis(); if (l) l.scrollTo(f, { offset: -90 }); else f.scrollIntoView();
  document.querySelector<HTMLElement>('[data-ask-msg]')?.focus({ preventScroll: true });
}
if (typeof document !== 'undefined') { paint(); box()?.addEventListener('input', edited); }
