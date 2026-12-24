// Contact sheet of the entrance at given seconds: node scripts/intro.cjs [desk|phone|WxH] outdir t1 t2 ...   (dev server on 4400)
const { chromium } = require('playwright');
(async () => {
  const [v, out, ...ts] = process.argv.slice(2);
  const vp = v === 'desk' ? { width: 1440, height: 900 } : v === 'phone' ? { width: 390, height: 844 } : { width: +v.split('x')[0], height: +v.split('x')[1] };
  const b = await chromium.launch(); const p = await b.newPage({ viewport: vp });
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !m.text().includes("GSAP target") && console.log(m.text().slice(0, 300))); p.on('pageerror', (e) => console.log('ERR', e.message));
  await p.addInitScript(() => { window.__hold = true; });
  await p.goto('http://127.0.0.1:4400/', { waitUntil: 'commit' });
  await p.waitForFunction(() => !!window.__intro, null, { timeout: 15000 }); await p.evaluate(() => { window.__intro.pause(); });
  await p.waitForTimeout(700);
  for (const t of ts) { await p.evaluate((t) => { window.__intro.seek(t, t > 5); }, +t); await p.waitForTimeout(80); await p.screenshot({ path: `${out}/${v}-${t}.png` }); }
  await b.close();
})();
