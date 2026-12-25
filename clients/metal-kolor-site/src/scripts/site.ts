import { startMotion } from './motion';
import { entrance } from './entrance';
/** Sections add their own scroll moments with `import { ready } from '../../scripts/site'; ready.then(() => scrollMoment(...))`. */
// A section as tall as its text ends between two pixels, and the page would show through there as a thin line. Fill it up to the next one.
const fills = new Map<Element, HTMLElement>();
const even = new ResizeObserver((all) => all.forEach(({ target: el }) => {
  const f = fills.get(el)!, now = el.getBoundingClientRect().height;
  if (Math.abs(now - Math.round(now)) < 0.05) return; // good already; browsers count in 1/64 px, so chasing the exact number would never end
  const h = now - (parseFloat(f.style.height) || 0); f.style.height = `${(Math.ceil(h) - h).toFixed(3)}px`;
}));
document.querySelectorAll('.sec.flow, .sec#pitanja').forEach((s) => { const f = document.createElement('i'); f.style.display = 'block'; s.append(f); fills.set(s, f); even.observe(s); });
// One section per frame sets itself up, so the headline does not hitch while the door opens.
// The door and the header's own entrance belong to the homepage. On the other pages the header is simply there.
const page = startMotion('home' in document.documentElement.dataset ? entrance : undefined).ready; let turn = 0;
export const ready = { then: (set: () => void) => { page.then(() => setTimeout(set, 17 * turn++)); } };
