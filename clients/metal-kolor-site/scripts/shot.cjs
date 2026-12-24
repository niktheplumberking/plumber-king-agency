// Your section next to the approved picture:  node scripts/shot.cjs House desk|phone [outdir] [--y=0.5] [--wait=ms] [--w=768]
//   full section, motion finished:   out/<Name>-<v>.jpg = left approved, right yours
//   --y=0.5   scroll so the section's middle is in the window and shoot the window (to see a scroll moment on its way)
// node scripts/shot.cjs House desk out --film=6   film strip of 6 windows while scrolling through
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs');
const S = require('./sections.json'); 
(async () => {
  const a = process.argv.slice(2), opt = Object.fromEntries(a.filter((x) => x.startsWith('--')).map((x) => x.slice(2).split('=')));
  const [n, v = 'desk', out = '/tmp'] = a.filter((x) => !x.startsWith('--')); const d = v === 'desk';
  const w = +(opt.w || (d ? 1440 : 390)), h = +(opt.h || (d ? 900 : 844));
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: opt.reduced ? 'reduce' : 'no-preference', hasTouch: !d, deviceScaleFactor: d ? 1 : 2 });
  const p = await c.newPage(); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 300)));
  const url = n === 'Footer' ? '/dev/Hero/' : `/dev/${n}/`;
  await p.goto(`http://127.0.0.1:4400${url}?bez-vrata`, { waitUntil: 'load' }); await p.waitForTimeout(500);
  const sel = n === 'Footer' ? 'footer' : '[data-alone] > section';
  const box = async () => p.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height, sw: document.documentElement.scrollWidth, cw: innerWidth }; });
  let r = await box(); if (r.sw > r.cw) console.log('WIDER THAN THE WINDOW', r.sw, r.cw);
  const go = async (y) => p.evaluate((y) => { scrollTo(0, y); }, Math.max(0, y));
  if (opt.film) { const k = +opt.film, f = []; for (let i = 0; i < k; i++) { const y0 = r.y - h * 0.8, y1 = r.y + r.h - h * 0.4; await go(y0 + (y1 - y0) * i / (k - 1)); await p.waitForTimeout(+(opt.wait || 500)); const q = `${out}/${n}-${v}-f${i}.png`; await p.screenshot({ path: q }); f.push(q); }
    execFileSync('montage', [...f, '-tile', '3x', '-resize', d ? '620x' : 'x700', '-geometry', '+4+4', `${out}/${n}-${v}-film.jpg`]); f.forEach((q) => fs.unlinkSync(q)); await b.close(); return; }
  if (opt.y !== undefined) { await go(r.y + r.h * +opt.y - h / 2); await p.waitForTimeout(+(opt.wait || 1500)); await p.screenshot({ path: `${out}/${n}-${v}-y${opt.y}.png` }); await b.close(); return; }
  for (let y = r.y - h; y < r.y + r.h; y += h * 0.45) { await go(y); await p.waitForTimeout(220); }
  await p.waitForTimeout(+(opt.wait || 1500)); await p.addStyleTag({ content: '.hd,.sbar{display:none!important}.sec{content-visibility:visible!important}' }); r = await box();
  await p.screenshot({ path: `${out}/_${n}-${v}.png`, clip: { x: 0, y: r.y, width: w, height: r.h }, fullPage: true });
  const hh = S[n][d ? 'd' : 'm'][1], pic = `/tmp/mk/approved/${n}-${v}.png`; // cut from round-4 pictures
  execFileSync('convert', [pic, `${out}/_${n}-${v}.png`, '-background', 'red', '-gravity', 'north', '+smush', '16', '-resize', d ? '1900x' : '1000x', '-quality', '88', `${out}/${n}-${v}.jpg`]);
  console.log(`${out}/${n}-${v}.jpg`, 'height', Math.round(r.h), 'approved', hh, '| yours alone:', `${out}/_${n}-${v}.png`); await b.close();
})();
