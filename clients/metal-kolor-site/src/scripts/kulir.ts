/* Kulir: the grain mixer (ticks, works without motion too) and two scroll moments: the wall gets its coats, the plinth gets measured. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const moving = () => document.documentElement.classList.contains('motion');
const soft = (t: number) => t * t * (3 - 2 * t), unit = (v: number) => Math.min(1, Math.max(0, v));

/* ---------- the mixer ----------
 * shade = the light on every grain, grain = its number 0..59 (red, x 4) and how much it covers (green). With n colours picked, grain g gets
 * colour g * n / 60. A new mix walks through the sample from left to right, one grain after another. */
const mix = document.querySelector<HTMLElement>('[data-mix]');
if (mix) {
  const boxes = [...mix.querySelectorAll<HTMLInputElement>('input')], wide = matchMedia('(min-width:1000px)');
  const n = mix.querySelector('[data-mix-n]')!, t = mix.querySelector('[data-mix-t]')!;
  type Maps = { sh: Uint8ClampedArray; gr: Uint8ClampedArray; W: number; H: number; ctx: CanvasRenderingContext2D };
  const cache: Record<string, Promise<Maps>> = {};
  const maps = (): Promise<Maps> => {
    const i = wide.matches ? 0 : 1;
    return (cache[i] ??= (async () => {
      const cv = mix.querySelectorAll('canvas')[i], W = cv.width, H = cv.height;
      const read = async (src: string) => {
        const im = new Image(); im.src = src; await im.decode();
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(im, 0, 0, W, H); return x.getImageData(0, 0, W, H).data;
      };
      const [sh, gr] = await Promise.all([read(mix.dataset.shade!.split(' ')[i]), read(mix.dataset.grain!.split(' ')[i])]);
      return { sh, gr, W, H, ctx: cv.getContext('2d')! };
    })().catch((e) => { delete cache[i]; throw e; }));
  };
  const picked = () => boxes.filter((b) => b.checked);
  const START = picked().map((b) => b.value).join();
  const table = (list: HTMLInputElement[]) => { // colour of grain 0..59; null = the approved picture itself
    if (list.map((b) => b.value).join() === START) return null;
    const c = list.map((b) => b.dataset.c!.split(',').map(Number));
    return Array.from({ length: 60 }, (_, g) => c[Math.floor((g * c.length) / 60)]);
  };
  type Table = number[][] | null;
  let shown: Table = null, busy = false, want: { t: Table } | null = null;
  function draw(m: Maps, from: Table, to: Table, p: number) {
    const img = m.ctx.createImageData(m.W, m.H), o = img.data, { sh, gr, W } = m;
    const base = (to ?? from)!, old = from ?? base;
    for (let i = 0, x = 0; i < o.length; i += 4, x = x + 1 === W ? 0 : x + 1) {
      const cover = gr[i + 1]; if (!cover) continue;
      const g = Math.min(59, Math.round(gr[i] / 4)), k = soft(unit((p * 1.3 - 0.72 * (x / W) - 0.28 * (g / 60)) / 0.3)), l = (sh[i] * 1.25) / 255;
      const a = old[g], b = base[g];
      o[i] = (a[0] + (b[0] - a[0]) * k) * l; o[i + 1] = (a[1] + (b[1] - a[1]) * k) * l; o[i + 2] = (a[2] + (b[2] - a[2]) * k) * l;
      o[i + 3] = cover * (from && to ? 1 : from ? 1 - k : k);
    }
    m.ctx.putImageData(img, 0, 0);
    if (m.ctx.canvas === mix!.querySelectorAll('canvas')[0]) (mix!.querySelectorAll('canvas')[2] as HTMLCanvasElement).getContext('2d')!.putImageData(img, 0, 0); // the same grains again, on to the window's edge
    if (m.ctx.canvas === mix!.querySelectorAll('canvas')[1]) mix!.querySelectorAll<HTMLCanvasElement>('.tl,.tr').forEach((c) => { if (c.offsetParent) c.getContext('2d')!.putImageData(img, 0, 0); }); // tablet: the copies at its sides
  }
  async function next() {
    if (busy || !want) return;
    busy = true; const to = want.t, from = shown; want = null;
    try {
      const m = await maps(), run = { p: 0 };
      if (from || to) {
        if (moving()) await new Promise<void>((r) => { gsap.to(run, { p: 1, duration: 0.9, ease: 'none', onUpdate: () => draw(m, from, to, run.p), onComplete: () => r() }); });
        else draw(m, from, to, 1);
      }
      shown = to;
    } catch { /* maps did not load: ticks and the enquiry still work */ }
    busy = false; void next();
  }
  const words = () => { const l = picked().map((b) => b.value); return l.length > 1 ? `${l.slice(0, -1).join(', ')} i ${l[l.length - 1]}` : l[0]; };
  const lock = () => { const c = picked().length; boxes.forEach((b) => { if (b.checked ? c < 2 : c > 4) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); }); };
  boxes.forEach((b) => {
    b.addEventListener('click', (e) => { if (b.getAttribute('aria-disabled') === 'true') e.preventDefault(); }); // six colours or none: not possible
    b.addEventListener('change', () => {
      lock(); n.textContent = `Izabrano: ${picked().length} od 5`; t.textContent = words();
      want = { t: table(picked()) }; void next();
    });
  });
  // The other screen size has its own canvas: draw the present mix there too.
  wide.addEventListener('change', async () => { if (shown) { const now = shown; try { draw(await maps(), now, now, 1); } catch { /* stays the picture */ } } });
  mix.querySelector('[data-mix-send]')!.addEventListener('click', (e) => { e.preventDefault(); addToAsk('kulir', `Mešavina zrna: ${words()}`); goToAsk(); });
  lock();
}

/* ---------- the coats ---------- */
/** One coat from its beginning to the trowelled front at f (0..1), along x or y. The front is a little uneven, like a coat being pulled. */
const front = (from: number, f: number, down: boolean) => {
  const pts = Array.from({ length: 41 }, (_, i) => { const s = i / 40, k = Math.min(1, (f - from) * 25), w = f + k * (0.008 * Math.sin(s * 14) + 0.004 * Math.sin(s * 37 + 1) + 0.0015 * Math.sin(i * 2.3)); return [w * 100, s * 100]; });
  const p = (a: number, b: number) => (down ? `${b.toFixed(1)}% ${a.toFixed(2)}%` : `${a.toFixed(2)}% ${b.toFixed(1)}%`);
  return `polygon(${[p(from * 100, 0), ...pts.map(([a, b]) => p(a, b)), p(from * 100, 100)].join(',')})`;
};
ready.then(() => {
  const strip = document.querySelector<HTMLElement>('[data-layers]'); if (!strip || !moving()) return;
  const lay = [...strip.querySelectorAll<HTMLElement>('[data-ly]')].slice(1), steps = [...strip.parentElement!.querySelectorAll<HTMLElement>('[data-step]')];
  const FROM = [0.23, 0.48, 0.73]; // where each coat begins
  gsap.matchMedia().add({ d: '(min-width:1000px)', m: '(max-width:999.98px)' }, (c) => {
    const down = !c.conditions!.d;
    scrollMoment(strip, (tl) => lay.forEach((el, i) => {
      const s = { f: FROM[i] }, set = () => { el.style.clipPath = s.f >= 1.019 ? 'none' : front(FROM[i], s.f, down); };
      set();
      tl.fromTo(s, { f: FROM[i] }, { f: 1.02, duration: 1, ease: 'sine.inOut', onUpdate: set }, i * 0.85)
        .fromTo(steps[i + 1], { opacity: 0.2 }, { opacity: 1, duration: 0.5 }, i * 0.85 + 0.05);
    }), down ? 'top 62%' : 'top 62%', down ? 'bottom 78%' : 'bottom 60%');
    return () => { lay.forEach((el) => (el.style.clipPath = '')); steps.forEach((el) => (el.style.opacity = '')); };
  });
});

/* ---------- the measures ---------- */
ready.then(() => {
  const w = document.querySelector<HTMLElement>('[data-measure]'); if (!w) return;
  const q = (s: string) => w.querySelector(s);
  scrollMoment(w, (tl) => {
    tl.fromTo(q('.mh'), { clipPath: 'inset(-10rem 100% -10rem 0%)' }, { clipPath: 'inset(-10rem 0% -10rem 0%)', duration: 1, ease: 'sine.inOut' }, 0)
      .fromTo(q('.g1'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.4)
      .fromTo(q('.mv'), { clipPath: 'inset(100% -10rem 0% -10rem)' }, { clipPath: 'inset(0% -10rem 0% -10rem)', duration: 0.7, ease: 'sine.inOut' }, 0.7)
      .fromTo(q('.g2'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.1)
      .fromTo(q('.g3'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.25)
      .fromTo(q('.g4'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.4);
  }, 'top 80%', 'bottom 92%');
});
