// An inner page next to the approved Figma picture:   node scripts/inner.cjs zidovi desk|phone [Section] [outdir]
//   out/<page>-<v>-<nn>-<Section>.jpg  = left approved, right yours, motion finished.   Pictures of the design: OK folder (env).
//   --w=768 tablet · --film=Section  strip of 6 windows while scrolling through it, motion on · --motion  finished state reached with motion on, scrolled through
// Also prints: script errors, page wider than the window, double ids, links without a target, sections with another height than the design.
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs');
const ALL = require('./inner-sections.json'), OK = process.env.OK || '/home/user/keep/conv/ok', PORT = process.env.PORT || 4400;
(async () => {
  const a = process.argv.slice(2), opt = Object.fromEntries(a.filter((x) => x.startsWith('--')).map((x) => { const [k, v] = x.slice(2).split('='); return [k, v ?? '1']; }));
  const [n, v = 'desk', ...r] = a.filter((x) => !x.startsWith('--')), only = r.find((x) => !x.includes('/')), out = r.find((x) => x.includes('/')) || '/tmp/inner';
  const d = v === 'desk', w = +(opt.w || (d ? 1440 : 390)), h = +(opt.h || (d ? 900 : 844)), P = ALL[n]; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), live = opt.film || opt.motion;
  const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: live ? 'no-preference' : 'reduce', hasTouch: !d, deviceScaleFactor: d || opt.film ? 1 : 2 });
  const p = await c.newPage(); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 400)));
  await p.goto(`http://127.0.0.1:${PORT}${P.url}`, { waitUntil: 'load' }); await p.waitForTimeout(400);
  const names = Object.keys(P.s), boxes = () => p.$$eval('main > section', (l) => l.map((e) => { const q = e.getBoundingClientRect(); return { y: q.top + scrollY, h: q.height, ask: e.matches('[data-ask]') && e.id === 'upit' && !!e.querySelector('.wall') }; }));
  if (opt.film) {
    const i = names.indexOf(opt.film), s = (await boxes())[i], f = [];
    for (let k = 0; k < 6; k++) { const y0 = Math.max(0, s.y - h * .85), y1 = s.y + s.h - h * .35; await p.evaluate((y) => scrollTo(0, y), y0 + (y1 - y0) * k / 5); await p.waitForTimeout(+(opt.wait || 350)); const q = `${out}/_f${process.pid}-${k}.png`; await p.screenshot({ path: q }); f.push(q); }
    const o = `${out}/${n}-${v}-${opt.film}-film.jpg`; execFileSync('montage', [...f, '-tile', d ? '3x' : '6x', '-resize', d ? '620x' : 'x640', '-geometry', '+4+4', o]); f.forEach((q) => fs.unlinkSync(q)); console.log(o); await b.close(); return;
  }
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += h * .8) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(live ? 260 : 60); }
  await p.waitForTimeout(live ? 1300 : 200); await p.evaluate(() => scrollTo(0, 0));
  const chk = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); return { w: document.documentElement.scrollWidth, cw: innerWidth, dup: [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))], bad: [...document.querySelectorAll('main a')].filter((x) => { const q = x.getAttribute('href') || ''; return !q || /TODO/.test(q) || (q[0] === '#' && q.length > 1 && !document.getElementById(q.slice(1))); }).map((x) => (x.getAttribute('href') || 'none') + ' ' + x.textContent.trim().slice(0, 40)), h1: document.querySelectorAll('h1').length, big: [...document.querySelectorAll('main img')].filter((x) => x.complete && !x.naturalWidth && x.getClientRects().length).map((x) => x.src.slice(-60)) }; });
  if (chk.w > chk.cw) console.log('WIDER THAN THE WINDOW', chk.w, chk.cw); if (chk.dup.length) console.log('DOUBLE IDS', chk.dup.join(' ')); if (chk.bad.length) console.log('LINKS', chk.bad.join(' | ')); if (chk.h1 !== 1) console.log('H1 COUNT', chk.h1); if (chk.big.length) console.log('BROKEN PICTURES', chk.big);
  await p.addStyleTag({ content: '.sbar{display:none!important}.hd{position:absolute!important}.sec{content-visibility:visible!important}' }); await p.waitForTimeout(500);
  const B = (await boxes()).filter((x) => !x.ask); if (B.length !== names.length) console.log('SECTIONS', B.length, 'design has', names.length);
  const pic = `${OK}/${n}-${d ? 'desktop' : 'phone'}.jpg`, k = d ? 1 : 2;
  const jobs = [];
  for (let i = 0; i < names.length; i++) {
    const s = P.s[names[i]][d ? 'd' : 'm'], m = B[i]; if (!m || (only && only !== names[i])) continue;
    if (s && w === (d ? 1440 : 390) && Math.abs(m.h - s[1]) > 1.5) console.log(`HEIGHT ${names[i]}: ${Math.round(m.h)}, design ${s[1]}`);
    const f = `${out}/${n}-${v}-${String(i + 1).padStart(2, '0')}-${names[i]}`, mine = `${f}.png`;
    await p.screenshot({ path: mine, clip: { x: 0, y: Math.max(0, m.y - 40), width: w, height: m.h + 40 + (m.y < 40 ? 0 : 40) }, fullPage: true });
    if (!s || w !== (d ? 1440 : 390)) { console.log(mine); continue; }
    const y0 = Math.max(0, s[0] - 40);
    execFileSync('convert', ['(', pic, '-crop', `${w * k}x${Math.round((s[1] + 40 + (s[0] < 40 ? 0 : 40)) * k)}+0+${Math.round(y0 * k)}`, '+repage', ')', mine, '-background', 'red', '-gravity', 'north', '+smush', '16', '-resize', d ? '1900x' : '1000x', '-quality', '86', `${f}.jpg`]);
    fs.unlinkSync(mine); jobs.push(`${f}.jpg`);
  }
  console.log(jobs.join('\n')); await b.close();
})();
