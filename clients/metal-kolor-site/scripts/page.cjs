// The whole homepage after a real scroll-through:  node scripts/page.cjs desk|phone out.jpg [base url]
const { chromium } = require('playwright'); (async () => {
  const [v = 'desk' /* or phone, or 1024x768 */, out = '/tmp/page.jpg', base = 'http://127.0.0.1:4500/'] = process.argv.slice(2), [w, h] = v.includes('x') ? v.split('x').map(Number) : v === 'desk' ? [1440, 900] : [390, 844], d = w > 999;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: !d });
  p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text().slice(0, 200)));
  p.on('response', (r) => r.status() > 399 && console.log(r.status(), r.url()));
  await p.goto(base + '?bez-vrata'); await p.waitForTimeout(3000);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += d ? 300 : 280) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(170); }
  await p.waitForTimeout(2500); // sections far away are not drawn, except for this picture
  await p.addStyleTag({ content: '.sbar{display:none!important}.sec{content-visibility:visible!important}' });
  await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 85 }); console.log(H, await p.evaluate(() => document.documentElement.scrollWidth)); await b.close();
})();
