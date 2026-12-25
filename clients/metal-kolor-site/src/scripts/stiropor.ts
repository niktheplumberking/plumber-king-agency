/* /fasadni-stiropor/ : 1) the two boards of the comparison are pushed together with the scroll,
 * 2) board thickness: one photo as a mesh in WebGL; the points of facade, sill and pipe slide, roof, wall and window stay,
 * 3) the tick list and the chosen thickness travel to the enquiry. */
import gsap from 'gsap';
import { ready } from './site';
import { scrollMoment } from './motion';
import { addToAsk, goToAsk } from './ask';

const motion = () => document.documentElement.classList.contains('motion'), wide = matchMedia('(min-width:1000px)');

/* ---------- 1 two boards, pushed in along the floor until they touch ---------- */
ready.then(() => {
  const [a, b] = [...document.querySelectorAll<HTMLElement>('[data-slab]')];
  scrollMoment(a.closest('section')!.querySelector('[role=table]')!, (tl) => {
    tl.fromTo(a, { x: () => -a.offsetWidth * 0.85 }, { x: 0, duration: 1, ease: 'power1.out' }, 0)
      .fromTo(b, { x: () => b.offsetWidth * 0.85 }, { x: 0, duration: 1, ease: 'power1.out' }, 0);
  }, 'top 108%', 'top 52%');
});

/* ---------- 2 thickness ----------
 * Points in px of the desktop photo (2160 wide): x, y, how far they go with the facade (0..1), and how they slide up or down along the
 * roof line for a thinner / thicker board (px per px). d = shift of the facade; 10 cm of board = 122 px on the photo. */
type P = [number, number, number, number?, number?];
const Y0 = 1600, S = 0.293;
const mesh = (end: number): P[][] => {
  const y1 = end - 125, col = (x0: number, w0: number, t0: number, x1: number, w1: number, t1: number): P[][] => [[[x0, t0, w0], [x1, t1, w1], [x1, y1, w1], [x0, y1, w0]], [[x0, y1, w0], [x1, y1, w1], [x1, end, 0], [x0, end, 0]]];
  return [
    // window frame under the lintel, reveal
    [[930, 872, 0], [1000, 873, 0, 0.171, 0.171], [1000, 893, 0], [930, 893, 0]], [[1000, 873, 0, 0.171, 0.171], [1018, 870, 0, 0.171, 0.171], [1018, 893, 0], [1000, 893, 0]],
    [[1018, 870, 0, 0.171, 0.171], [1257, 829, 1], [1257, 893, 1], [1018, 893, 0]], [[1018, 893, 0], [1257, 893, 1], [1262, 1278, 1], [1015, 1251, 0]],
    // lintel: board and render, then its face
    [[863, 677, 0], [950, 702, 1, S, S], [950, 871, 1], [863, 868, 0]], [[950, 702, 1, S, S], [1000, 716, 1, S, S], [1000, 873, 1], [950, 871, 1]],
    [[1000, 716, 1, S, S], [1257, 791, 1, S, S], [1257, 829, 1], [1000, 873, 1]],
    // face of the house, corner, pipe, sky
    [[1257, 791, 1, S, S], [1445, 846, 1, S, S], [1445, 930, 1], [1257, 829, 1]], [[1445, 846, 1, S, S], [1512, 874, 1, 0.4, -0.25], [1512, 930, 1], [1445, 930, 1]], [[1512, 874, 1, 0.4, -0.25], [1568, 857, 1, -0.25, -0.26], [1568, 930, 1], [1512, 930, 1]],
    [[1257, 829, 1], [1445, 930, 1], [1445, y1, 1], [1257, y1, 1]], [[1257, y1, 1], [1445, y1, 1], [1445, end, 0], [1257, end, 0]],
    ...col(1445, 1, 930, 1568, 1, 930), [[1568, 857, 1, -0.25, -0.26], [1590, 851, 1, -0.25, -0.26], [1590, 930, 1], [1568, 930, 1]], ...col(1568, 1, 930, 1590, 1, 930), ...col(1590, 1, 858, 1890, 0, 794),
    // brick wall: board, render, face
    ...col(863, 0, 1363, 950, 1, 1373), ...col(950, 1, 1373, 1257, 1, 1251),
    // sill on top of it
    [[740, 1333, 0], [1014, 1251, 0], [1296, 1280, 1], [1048, 1384, 1]], [[740, 1333, 0], [1048, 1384, 1], [1046, 1385, 1], [741, 1351, 0]], [[1048, 1384, 1], [1296, 1280, 1], [1304, 1326, 1], [1048, 1419, 1]],
    // roof and gutter over everything, they never move
    [[840, 590, 0], [1478, 700, 0], [1478, 855, 0], [840, 669, 0]], [[1478, 700, 0], [1515, 700, 0], [1515, 873, 0], [1478, 871, 0]], [[1515, 700, 0], [1890, 660, 0], [1890, 787, 0], [1515, 871, 0]],
  ];
};
const VS = 'attribute vec2 p,m;attribute vec2 w;uniform float d;uniform vec2 a,b,c;varying vec2 v;void main(){v=p*a+b;vec2 q=p+vec2(m.x*d,d<0.?w.x*d:w.y*d);gl_Position=vec4((q*a+b)*c-1.,0.,1.);gl_Position.y=-gl_Position.y;}';
const FS = 'precision mediump float;uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=texture2D(t,v);}';

const sec = document.querySelector<HTMLElement>('[data-thick]')!, cv = sec.querySelector('canvas')!, img = sec.querySelector<HTMLImageElement>('.p1 img')!;
const radios = [...sec.querySelectorAll<HTMLInputElement>('input')], now = { t: 10 };
const PX = 12.2; // photo px per cm
let gl: WebGLRenderingContext | null = null, count = 0, loc: Record<string, WebGLUniformLocation | null> = {}, src = '';
function setup() {
  const g = (gl ??= cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })); if (!g || !img.complete || !img.naturalWidth) return false;
  const key = img.currentSrc + wide.matches; if (key === src) return true;
  if (!src) {
    const pr = g.createProgram()!; for (const [k, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]] as const) { const h = g.createShader(k)!; g.shaderSource(h, s); g.compileShader(h); g.attachShader(pr, h); }
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) return false;
    g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bindTexture(g.TEXTURE_2D, g.createTexture());
    ['p', 'm', 'w'].forEach((n, i) => { const l = g.getAttribLocation(pr, n); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 24, i * 8); });
    for (const n of ['d', 'a', 'b', 'c']) loc[n] = g.getUniformLocation(pr, n);
  }
  src = key;
  g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, img);
  for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR]] as const) g.texParameteri(g.TEXTURE_2D, k, v);
  const f: number[] = [], add = ([x, y, w, n = 0, p = 0]: P) => f.push(x, y, w, 0, n, p);
  mesh(wide.matches ? 1725 : 1960).forEach(([a, b, c, d]) => { // each patch in 8 x 8, so that a stretched patch bends without a crease
    const N = 8, mix = (i: number, j: number) => { const u = i / N, v = j / N; return [0, 1, 2, 3, 4].map((k) => ((a[k] ?? 0) * (1 - u) + (b[k] ?? 0) * u) * (1 - v) + ((d[k] ?? 0) * (1 - u) + (c[k] ?? 0) * u) * v) as unknown as P; };
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]].forEach(([u, v]) => add(mix(u, v)));
  });
  count = f.length / 6; g.bufferData(g.ARRAY_BUFFER, new Float32Array(f), g.STATIC_DRAW);
  // photo px -> 0..1 of the picture. The phone has the same photo, 0.476 as big.
  if (wide.matches) { g.uniform2f(loc.a, 1 / 2160, 1 / 1725); g.uniform2f(loc.b, 0, 0); } else { g.uniform2f(loc.a, 0.476 / 780, 0.476 / 2160); g.uniform2f(loc.b, -244.8 / 780, 547.7 / 2160); }
  g.uniform2f(loc.c, 2, 2);
  return true;
}
function draw() {
  const d = (now.t - 10) * PX, flat = Math.abs(d) < 0.05;
  sec.querySelectorAll<HTMLElement>('[data-mv]').forEach((m) => (m.style.transform = flat ? '' : `translateX(${(((d * 0.476) / 780) * cv.offsetWidth).toFixed(1)}px)`));
  // the names step aside where the thicker wall comes near them
  const side = wide.matches ? Math.max(0, d) * 0.4 : 0;
  sec.querySelector<HTMLElement>('.nm')!.style.transform = side ? `translateX(${(side / 10).toFixed(2)}rem)` : '';
  sec.querySelectorAll<SVGGElement>('[data-ln]').forEach((l) => {
    const c = l.querySelector('circle')!, x = Number((c.dataset.x ??= c.getAttribute('cx')!)) + (l.dataset.ln === 'mv' ? d / 1.5 : 0); c.setAttribute('cx', x.toFixed(1));
    l.querySelectorAll('path').forEach((p) => p.setAttribute('d', p.getAttribute('d')!.replace(/^M[\d.]+/, `M${x.toFixed(1)}`).replace(/L[\d.]+/, `L${(1068 + side).toFixed(1)}`)));
  });
  if (flat || !setup()) { cv.style.visibility = ''; return; }
  const k = Math.min(devicePixelRatio, 2), w = Math.round(cv.offsetWidth * k), h = Math.round(cv.offsetHeight * k);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  gl!.viewport(0, 0, w, h); gl!.uniform1f(loc.d, d); gl!.clear(gl!.COLOR_BUFFER_BIT); gl!.drawArrays(gl!.TRIANGLES, 0, count);
  cv.style.visibility = 'visible';
}
function go(t: number, s = 0.8) { gsap.killTweensOf(now); if (motion()) gsap.to(now, { t, duration: s, ease: 'power2.inOut', onUpdate: draw, onComplete: draw }); else { now.t = t; draw(); } }
const pick = () => radios.find((r) => r.checked)!;
let asked = false, sent = false, chosen = Number(pick().value) !== 10; // chosen = the visitor moved the thickness, so it belongs to the enquiry
const line = () => `Fasadni stiropor, ${pick().value} cm.`;
radios.forEach((r) => r.addEventListener('change', () => {
  chosen = true;
  sec.querySelector('[data-t]')!.textContent = r.value; sec.querySelector('[data-o]')!.textContent = r.dataset.left!;
  go(Number(r.value)); if (asked || sent) addToAsk('stiropor', line());
}));
sec.querySelector('[data-thick-ask]')!.addEventListener('click', () => { asked = true; addToAsk('stiropor', line()); goToAsk(); });
const redraw = () => { if (Math.abs(now.t - 10) > 0.01) draw(); };
addEventListener('resize', redraw); img.addEventListener('load', redraw);
cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); gl = null; src = ''; cv.style.visibility = ''; });
if (Number(pick().value) !== 10) { const r = pick(); sec.querySelector('[data-t]')!.textContent = r.value; sec.querySelector('[data-o]')!.textContent = r.dataset.left!; now.t = Number(r.value); draw(); } // the browser kept the choice (back button)
// First look: the board grows to its ten centimetres, so that the eye sees what moves.
// It is set to five while it is still far below the window, so nothing jumps back in front of the visitor.
ready.then(() => {
  if (!motion() || pick().value !== '10') return;
  let armed = false; const arm = () => { if (armed || pick().value !== '10' || !setup()) return; armed = true; now.t = 5; draw(); };
  new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; if (e[0].boundingClientRect.top > innerHeight) { arm(); if (!armed) img.addEventListener('load', () => { if (sec.getBoundingClientRect().top > innerHeight) arm(); }, { once: true }); } o.disconnect(); }, { rootMargin: '0px 0px 120% 0px' }).observe(sec);
  gsap.timeline({ scrollTrigger: { trigger: sec.querySelector('.opts')!, start: wide.matches ? 'top 85%' : 'top 55%', once: true } }).call(() => { if (armed && pick().value === '10') go(10, 1.4); });
});

/* ---------- 3 the list ---------- */
const uz = document.querySelector<HTMLElement>('[data-uz]')!, box = [...uz.querySelectorAll<HTMLInputElement>('input')];
const list = () => { const l = box.filter((b) => b.checked).map((b) => b.value); return l.length ? `Uz stiropor: ${l.join(', ')}.` : ''; };
box.forEach((b) => b.addEventListener('change', () => { if (sent) addToAsk('uz-stiropor', list()); }));
uz.querySelector('[data-uz-send]')!.addEventListener('click', () => { sent = true; if (chosen) addToAsk('stiropor', line()); addToAsk('uz-stiropor', list()); goToAsk(); });
