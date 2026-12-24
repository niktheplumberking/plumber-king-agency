/** The room of the sum, drawn to scale (the way the approved drawing is built: 30° isometry, 82 units per metre for 4 × 3 × 2,6 m).
 *  Used by the page (first picture) and by scripts/vodic.ts (every change). All numbers in metres. */
export type Dims = { l: number; w: number; h: number; pw: number; ph: number; pn: number; vw: number; vh: number; vn: number };
export const EXAMPLE: Dims = { l: 4, w: 3, h: 2.6, pw: 1.5, ph: 1.4, pn: 1, vw: 0.9, vh: 2, vn: 1 };
/** Units of the drawing: 497 × 500, the same box for every room. */
export const BOX = { w: 497, h: 500.2 };
const CX = Math.cos(Math.PI / 6) * 1.0001, f = (n: number) => +n.toFixed(1);

/** Window or door i of n, side by side, never wider than its share of the wall and never higher than the wall. */
const slots = (n: number, len: number, wide: number) => { const c = Math.min(8, Math.max(0, Math.round(n))), s = len / (c || 1), b = Math.min(wide, s * 0.92); return Array.from({ length: c }, (_, i) => [s * i + (s - b) / 2, s * i + (s + b) / 2]); };

export function room(d: Dims): { art: string; dims: string; pills: { l: [number, number]; w: [number, number]; h: [number, number] } } {
  const { l: L, w: W, h: H } = d, u = Math.min(BOX.w / ((L + W) * CX), BOX.h / ((L + W) / 2 + H));
  const x0 = (BOX.w - (L + W) * CX * u) / 2 + W * CX * u, y0 = (BOX.h - ((L + W) / 2 + H) * u) / 2 + H * u; // the far corner of the floor
  /** a = metres along the length, b = along the width, z = up */
  const p = (a: number, b: number, z = 0): [number, number] => [x0 + (a - b) * CX * u, y0 + ((a + b) / 2 - z) * u];
  const P = (...q: [number, number][]) => q.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');
  const face = (q: [number, number][], fill: string) => `<path d="${P(...q)}Z" fill="${fill}"/>`;
  const line = (q: [number, number][], c = 'w') => `<path class="${c}" d="${P(...q)}"/>`;
  let s = face([p(0, 0), p(L, 0), p(L, W), p(0, W)], '#B98C62');
  for (let i = 1; i < 10; i++) s += line([p(0, W * i / 10), p(L, W * i / 10)], 'b');
  s += face([p(0, 0), p(L, 0), p(L, 0, H), p(0, 0, H)], '#B9CDAC') + face([p(0, 0), p(0, W), p(0, W, H), p(0, 0, H)], '#9DB68E')
    + face([p(0, 0), p(L, 0), p(L, 0, 0.1), p(0, 0, 0.1)], '#F4F6F4') + face([p(0, 0), p(0, W), p(0, W, 0.1), p(0, 0, 0.1)], '#DDE4DB');
  const ph = Math.min(d.ph, H - 0.15), z = Math.max(0.05, Math.min(0.9, H - ph - 0.1));
  for (const [a, b] of slots(d.pn, W, d.pw)) {
    const m = (a + b) / 2, e = Math.min(0.08, (b - a) / 6, ph / 6), g = e / 2;
    s += face([p(0, a, z), p(0, b, z), p(0, b, z + ph), p(0, a, z + ph)], '#fff');
    for (const [c, k] of [[a + e, m - g], [m + g, b - e]]) s += face([p(0, c, z + e), p(0, k, z + e), p(0, k, z + ph - e), p(0, c, z + ph - e)], '#CFE8FA');
  }
  s += line([p(0, W, H), p(0, 0, H), p(L, 0, H)]) + line([p(0, 0), p(0, 0, H)]) + line([p(0, W, H), p(0, W), p(L, W)]) + line([p(L, W), p(L, 0), p(L, 0, H)])
    + line([p(0, W, H), p(L, W, H), p(L, 0, H)], 'd') + line([p(L, W, H), p(L, W)], 'd');
  const vh = Math.min(d.vh, H - 0.05);
  for (const [a, b] of slots(d.vn, W, d.vw)) {
    const e = Math.min(0.08, (b - a) / 6), [kx, ky] = p(L, b - e - Math.min(0.12, (b - a) / 6), Math.min(0.95, vh / 2));
    s += face([p(L, a), p(L, b), p(L, b, vh), p(L, a, vh)], '#fff') + face([p(L, a + e, 0.06), p(L, b - e, 0.06), p(L, b - e, vh - e), p(L, a + e, vh - e)], '#EDF1F4') + `<circle cx="${f(kx)}" cy="${f(ky)}" r="4.5" fill="#5A616E"/>`;
  }
  // the three measures, a little outside of the room
  const off = ([x, y]: [number, number], a: number, b: number): [number, number] => [x + a, y + b];
  const A = off(p(0, W), -11, 20), B = off(p(L, W), -11, 20), C = off(p(L, 0), 11, 20), D = off(p(L, W), 11, 20), E = off(p(0, W), -20, 0), F = off(p(0, W, H), -20, 0);
  const tick = (q: [number, number], a: number, b: number) => line([off(q, a, b), off(q, -a, -b)]);
  const dims = line([A, B]) + tick(A, 4.5, -7.8) + tick(B, 4.5, -7.8) + line([C, D]) + tick(C, 4.5, 7.8) + tick(D, 4.5, 7.8) + line([E, F]) + tick(E, 9, 0) + tick(F, 9, 0);
  const mid = (q: [number, number], r: [number, number], a = 0, b = 0): [number, number] => [f((q[0] + r[0]) / 2 + a), f((q[1] + r[1]) / 2 + b)];
  return { art: s, dims, pills: { l: mid(A, B, -9, 12), w: mid(C, D, 9, 12), h: mid(E, F) } };
}
