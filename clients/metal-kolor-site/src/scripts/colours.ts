/* Section 3, the picker (approved video 3-boja-kuce.mp4). A shade is painted into the photo pixel by pixel: shade x the light
 * the white wall had there, inside a mask per part. So shadows and texture stay, for any shade. The roller uncovers it. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { ready } from './site';
import { addToAsk, goToAsk } from './ask';

type Part = 'fasada' | 'sokla' | 'stolarija';
/* Photo units: 1440 x 810. The canvas is the house only, 1.5 px per unit, from (360, 174). */
const CX = 360, CY = 174, K = 1.5;
/* channel in the mask file, light of the unpainted part, area, where the first pass ends, size of the roller */
const PARTS: Record<Part, { ch: number; ref: number; x: [number, number]; y: [number, number]; mid: number; size: number }> = {
  fasada: { ch: 0, ref: 226, x: [362, 1077], y: [206, 688], mid: 436, size: 1 },
  sokla: { ch: 1, ref: 115, x: [364, 1074], y: [680, 725], mid: 725, size: 0.25 },
  stolarija: { ch: 2, ref: 241, x: [466, 978], y: [264, 720], mid: 436, size: 1 },
};
const RW = 306, SLEEVE = { x: 0.1, y: 0.535 }; // width in photo units; middle of the wool in the roller picture
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export function colours() {
  const root = document.querySelector<HTMLElement>('[data-colours]'); if (!root) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const IO = CustomEase.create('io', '0.65,0,0.35,1');
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s)!, all = <T extends Element = HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const box = q('[data-box]'), canvas = q<HTMLCanvasElement>('[data-paint]'), ctx = canvas.getContext('2d')!, roller = q('[data-roller]');
  const fan = q('[data-fan]'), rotor = q('[data-rotor]'), strips = all<HTMLButtonElement>('[data-shade]'), arms = all('[data-arm]');
  const W = canvas.width, H = canvas.height, desk = matchMedia('(min-width:1000px)');
  const moving = () => document.documentElement.classList.contains('motion');
  const name = (hex: string) => strips.find((s) => s.dataset.shade === hex)!.textContent!.trim();
  const picked: Record<Part, string> = { fasada: '#C96F4C', sokla: '#5A616C', stolarija: '#F4F1E8' };
  const onWall: Partial<Record<Part, string>> = { fasada: '#C96F4C' }; // what the photo shows; the other two keep the photo's own colour until picked
  let part: Part = 'fasada';

  /* ---------- the paint ---------- */
  let data: Promise<{ px: Uint8ClampedArray; mk: Uint8ClampedArray }> | null = null;
  const image = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };
  const load = () => (data ??= (async () => {
    const [w, m] = await Promise.all([image(root.dataset.white!), image(root.dataset.masks!), ...root.dataset.pre!.split(' ').map((s) => image(s).catch(() => null))]) as HTMLImageElement[];
    const read = (im: HTMLImageElement) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0, W, H); return x.getImageData(0, 0, W, H).data;
    };
    return { px: read(w), mk: read(m) };
  })().catch((e) => { data = null; throw e; }));

  /** The whole house front in the given colours, as one solid picture. */
  function scene({ px, mk }: { px: Uint8ClampedArray; mk: Uint8ClampedArray }, col: Partial<Record<Part, string>>) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d')!, img = x.createImageData(W, H), o = img.data;
    const ps = (Object.keys(col) as Part[]).map((p) => ({ ch: PARTS[p].ch, c: rgb(col[p]!).map((v) => v / PARTS[p].ref) }));
    for (let i = 0; i < o.length; i += 4) {
      let r = px[i], g = px[i + 1], b = px[i + 2]; const l = (r + g + b) / 3;
      for (const p of ps) {
        const a = mk[i + p.ch] / 255; if (a < 0.004) continue;
        r += (Math.min(255, p.c[0] * l) - r) * a; g += (Math.min(255, p.c[1] * l) - g) * a; b += (Math.min(255, p.c[2] * l) - b) * a;
      }
      o[i] = r; o[i + 1] = g; o[i + 2] = b; o[i + 3] = 255;
    }
    x.putImageData(img, 0, 0); return c;
  }

  /* ---------- the roller ---------- */
  const queue = new Map<Part, string>(); // only the last wish per part waits
  let run: gsap.core.Timeline | null = null, busy = false;
  async function next() {
    if (busy) return;
    const job = queue.entries().next().value as [Part, string] | undefined; if (!job) return;
    busy = true; const [p, hex] = job; queue.delete(p);
    try {
      const d = await load();
      onWall[p] = hex; const s = scene(d, onWall), g = PARTS[p];
      const show = (x0: number, y0: number, x1: number, y1: number) => {
        const a = Math.max(0, Math.round((x0 - CX) * K)), b = Math.round((y0 - CY) * K), w = Math.min(W, Math.round((x1 - CX) * K)) - a, h = Math.min(H, Math.round((y1 - CY) * K)) - b;
        if (w > 0 && h > 0) ctx.drawImage(s, a, b, w, h, a, b, w, h);
      };
      const [x0, x1] = g.x, [y0, y1] = g.y, all1 = () => show(x0, y0, x1, y1);
      if (!moving()) all1(); else await new Promise<void>((done) => {
        const r = box.getBoundingClientRect(), u = r.width / 1440, k = g.size, two = g.mid < y1;
        const out = (innerWidth - r.left) / u + RW * k * SLEEVE.x + 30, left = x0 - RW * k * SLEEVE.x - 6;
        const top = (y0 + g.mid) / 2, low = two ? (g.mid + y1) / 2 : top, pos = { x: out, y: top };
        const base = r.top - root!.getBoundingClientRect().top, side = r.left - root!.querySelector('.stage')!.getBoundingClientRect().left;
        let pass = 1;
        const paint = () => {
          gsap.set(roller, { x: side + (pos.x - RW * k * SLEEVE.x) * u, y: base + (pos.y - (RW * 564 / 654) * k * SLEEVE.y) * u, scale: k });
          if (pass === 1) show(Math.max(x0, pos.x), y0, x1, g.mid); else { show(x0, y0, x1, g.mid); if (two) show(x0, g.mid, Math.min(x1, pos.x), y1); }
        };
        roller.style.setProperty('--c', hex); paint(); roller.classList.add('go');
        const tl = run = gsap.timeline({ defaults: { ease: IO }, onUpdate: paint, onComplete: () => { all1(); roller.classList.remove('go'); run = null; done(); } });
        tl.to(pos, { x: left, duration: 1.05 }, 0).to(pos, { y: low, duration: 0.55 }, 0.86).call(() => { pass = 2; }, [], 1.05).to(pos, { x: out, duration: 1.2 }, 1.14);
        if (queue.size) tl.timeScale(2.4);
      });
    } catch (e) { console.error('Colour could not be painted.', e); }
    busy = false; next();
  }
  // A tap while the roller works: it hurries to the end of its wall, then paints the last wish.
  const hurry = () => { if (run) gsap.to(run, { timeScale: 2.4, duration: 0.25, ease: 'sine.out' }); };
  addEventListener('resize', () => { if (run) run.progress(1); });

  /* ---------- choosing ---------- */
  function mark(focus = false) {
    strips.forEach((s) => { const on = s.dataset.shade === picked[part]; s.setAttribute('aria-checked', String(on)); s.tabIndex = on ? 0 : -1; if (on && focus) s.focus({ preventScroll: true }); });
    turnTo(strips.findIndex((s) => s.dataset.shade === picked[part]));
  }
  function choosePart(p: Part) {
    part = p; all('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === p)));
    fan.setAttribute('aria-label', `Nijansa: ${label(p)}`); mark();
  }
  const label = (p: Part) => q(`[data-part="${p}"] b`).textContent!;
  function chooseShade(hex: string, focus = false) {
    const same = picked[part] === hex; picked[part] = hex; mark(focus); if (same) return;
    const b = q(`[data-part="${part}"]`); b.querySelector<HTMLElement>('.sw')!.style.backgroundColor = hex; b.querySelector('[data-name]')!.textContent = name(hex);
    q('[data-say]').textContent = `${label(part)}: ${name(hex)}`;
    if (part === 'fasada') { try { sessionStorage.setItem('mk-zid', hex); } catch { /* private mode */ } dispatchEvent(new CustomEvent('mk-zid', { detail: hex })); }
    queue.delete(part); queue.set(part, hex); hurry(); next();
  }
  all('[data-part]').forEach((b) => b.addEventListener('click', () => choosePart(b.dataset.part as Part)));
  strips.forEach((s, i) => {
    s.addEventListener('click', () => { if (!dragged) chooseShade(s.dataset.shade!); });
    s.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: strips.length - 1 }[e.key]; if (to === undefined) return;
      e.preventDefault(); chooseShade(strips[(to + strips.length) % strips.length].dataset.shade!, true); if (desk.matches) q('[data-box]').scrollIntoView({ block: 'nearest' });
    });
  });
  all('[data-light]').forEach((b) => b.addEventListener('click', () => {
    load().catch(() => {}); root.classList.toggle('eve', b.dataset.light === 'vece');
    all('[data-light]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));
  q('[data-take]').addEventListener('click', () => {
    addToAsk('nijanse', `Nijanse sa sajta: fasada ${name(picked.fasada)}, sokla ${name(picked.sokla)}, stolarija ${name(picked.stolarija)}.`); goToAsk();
  });

  /* ---------- phone: the card turns under the thumb ---------- */
  const STEP = 8, MID = 5, LIM = 8; // degrees between strips, strip in the middle, how far from the middle a chosen strip may be
  let rot = 0, dragged = false;
  const clampRot = gsap.utils.clamp(-(11 - MID) * STEP + LIM, MID * STEP - LIM);
  const turn = (v: number, d = 0.7) => { rot = clampRot(v); if (d && moving()) gsap.to(rotor, { rotation: rot, duration: d, ease: 'power3.out', overwrite: 'auto' }); else gsap.set(rotor, { rotation: rot }); };
  function turnTo(i: number) { if (desk.matches) return; const a = (i - MID) * STEP + rot; if (Math.abs(a) > LIM) turn(rot - a + Math.sign(a) * LIM); }
  desk.addEventListener('change', () => { rot = 0; gsap.set(rotor, { rotation: 0 }); if (!desk.matches) mark(); });
  let from = 0, at = 0, last = 0, when = 0, speed = 0, id = -1;
  fan.addEventListener('pointerdown', (e) => {
    dragged = false; if (desk.matches || !e.isPrimary) return;
    gsap.killTweensOf(rotor, 'rotation'); at = rot = gsap.getProperty(rotor, 'rotation') as number; id = e.pointerId; from = last = e.clientX; when = e.timeStamp; speed = 0;
  });
  addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return; const dx = e.clientX - from;
    if (!dragged && Math.abs(dx) < 7) return;
    if (!dragged) { dragged = true; fan.setPointerCapture(id); }
    const deg = 180 / Math.PI / (60 * parseFloat(getComputedStyle(document.documentElement).fontSize)), dt = Math.max(1, e.timeStamp - when);
    speed = 0.7 * ((e.clientX - last) * deg / dt) + 0.3 * speed; last = e.clientX; when = e.timeStamp; turn(at + dx * deg, 0);
  });
  const drop = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; if (dragged) { turn(rot + (e.timeStamp - when < 80 ? speed * 260 : 0), 0.9); setTimeout(() => { dragged = false; }, 60); } };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

  /* ---------- load when near, and the card opens when it comes into view ---------- */
  new IntersectionObserver((en, ob) => { if (en.some((x) => x.isIntersecting)) { ob.disconnect(); root.classList.add('near'); load().catch(() => {}); } }, { rootMargin: '700px 0px' }).observe(root);
  ready.then(() => {
    if (!moving()) return;
    const mid = () => (desk.matches ? 5.5 : 5);
    const shut = () => { gsap.set(rotor, { y: 46 * parseFloat(getComputedStyle(document.documentElement).fontSize) }); gsap.set(arms, { rotation: (i: number) => (i - mid()) * 0.5 }); };
    let show: gsap.core.Timeline | null = null; shut();
    ScrollTrigger.create({
      trigger: fan, start: `clamp(top ${desk.matches ? 82 : 88}%)`, once: true,
      onEnter: () => { show = gsap.timeline()
        .to(rotor, { y: 0, duration: 0.85, ease: 'power3.out' }, 0)
        .to(arms, { rotation: (i: number) => (i - mid()) * STEP, duration: 1.15, ease: IO, clearProps: 'transform' }, 0.5); },
    });
    // Another size: a closed card is laid out again, an opening one is open.
    desk.addEventListener('change', () => { if (show) show.progress(1); else shut(); });
  });
}
