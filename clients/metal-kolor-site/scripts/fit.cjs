// Does it fit the screen, and does every ground reach the window's edges?
//   node scripts/fit.cjs /zidne-lajsne/ [--vp=1680x920,1440x790] [--shots=outdir] [--base=http://127.0.0.1:4400] [--only=id-or-number]
// Prints per section: height in rem, fits yes/no per window, and EDGE = something that stops at the frame's edge while the window goes on.
// --shots: per window one jpg per section, exactly what the visitor sees with the section at the top. With --old=<base of the old build>: old left, new right.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), fs = require('fs');
(async () => {
  const a = process.argv.slice(2), o = Object.fromEntries(a.filter((x) => x.startsWith('--')).map((x) => x.slice(2).split('='))), u = a.find((x) => !x.startsWith('--')) || '/';
  const vps = (o.vp || '1680x920').split(',').map((v) => v.split('x').map(Number)), base = o.base || 'http://127.0.0.1:4400', b = await chromium.launch(), rows = {};
  const open = async (host, w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce', hasTouch: w < 1000 }); p.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
    if (!o.shots) await p.route(/\.(avif|webp|jpg|jpeg)(\?|$)/, (r) => r.abort());
    await p.goto(host + u, { waitUntil: 'load' }); await p.addStyleTag({ content: '.sec{content-visibility:visible!important}astro-dev-toolbar{display:none!important}' });
    if (o.shots) await p.evaluate(async () => { document.querySelectorAll('img').forEach((i) => (i.loading = 'eager')); for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
    await p.waitForTimeout(300); return p;
  };
  for (const [w, h] of vps) {
    const p = await open(base, w, h);
    const S = await p.evaluate(() => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize), W = document.documentElement.clientWidth, f = innerWidth >= 1000 ? 144 * rem : 39 * rem, L = (W - f) / 2, R = L + f, out = [];
      if (document.documentElement.scrollWidth > innerWidth) console.log('wide');
      document.querySelectorAll('main > section, main > * > section, footer').forEach((s) => {
        const r = s.getBoundingClientRect(), bad = [];
        if (W - f > 6) for (const e of s.querySelectorAll('*')) {
          if (e.closest('svg') && e.tagName !== 'svg') continue; const t = e.getBoundingClientRect(), c = getComputedStyle(e); if (!t.width || t.width < 4 * rem || t.height < 1.5 * rem || c.visibility === 'hidden') continue;
          const paints = ['IMG', 'svg', 'CANVAS'].includes(e.tagName) || c.backgroundImage !== 'none' || (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && c.backgroundColor !== 'transparent');
          if (!paints) continue; const n = `${e.tagName.toLowerCase()}.${String(e.getAttribute('class') || e.parentElement.className || '').split(' ').filter((x) => !x.startsWith('astro')).join('.')}`;
          const l = Math.abs(t.left - L) < 0.35 * rem, g = Math.abs(t.right - R) < 0.35 * rem; if (l || g) bad.push(`${n}[${l ? 'L' : ''}${g ? 'R' : ''}]`);
        }
        out.push({ id: s.id || s.className.replace(/\s*astro-\S+/g, ''), h: +(r.height / rem).toFixed(1), px: r.height, y: r.top + scrollY, bad: [...new Set(bad)] });
      });
      return { out, rem, sw: document.documentElement.scrollWidth, W };
    });
    if (S.sw > S.W) console.log(`${w}x${h} WIDER THAN THE WINDOW ${S.sw}`);
    S.out.forEach((s, i) => { const k = `${i + 1} ${s.id}`; rows[k] ??= { h: s.h, fit: [], bad: new Set() }; rows[k].fit.push(`${w}x${h}:${s.px <= h + 1 ? 'ok' : `+${Math.round((s.px / h - 1) * 100)}%`}`); s.bad.forEach((x) => rows[k].bad.add(x)); });
    console.log(`${w}x${h} rem ${S.rem.toFixed(2)}: ${S.out.filter((s) => s.px <= h + 1).length} of ${S.out.length} fit`);
    if (o.shots) {
      fs.mkdirSync(o.shots, { recursive: true }); const old = o.old && (await open(o.old, w, h));
      const oy = old && (await old.evaluate(() => [...document.querySelectorAll('main > section, main > * > section, footer')].map((s) => s.getBoundingClientRect().top + scrollY)));
      for (let i = 0; i < S.out.length; i++) {
        if (o.only && o.only !== S.out[i].id && +o.only !== i + 1) continue; const f = `${o.shots}/${w}x${h}-${String(i + 1).padStart(2, '0')}`, H = Math.min(2400, Math.max(h, Math.ceil(S.out[i].px)));
        const cut = async (pg, y, name) => { await pg.setViewportSize({ width: w, height: h }); await pg.evaluate((y) => scrollTo(0, y), y); await pg.waitForTimeout(150); await pg.screenshot({ path: name }); };
        await cut(p, S.out[i].y, `${f}.png`); const parts = [`${f}.png`];
        if (S.out[i].px > h * 1.02) { await cut(p, S.out[i].y + S.out[i].px - h, `${f}-b.png`); parts.push(`${f}-b.png`); } // the lower part of a taller one
        if (old) { await cut(old, oy[i], `${f}-o.png`); parts.unshift(`${f}-o.png`); }
        execFileSync('convert', [...parts, '-background', 'red', '+smush', '14', '-resize', '2000x2000>', '-quality', '85', `${f}.jpg`]); parts.forEach((x) => fs.unlinkSync(x));
      }
      old && (await old.close());
    }
    await p.close();
  }
  for (const [k, v] of Object.entries(rows)) console.log(`${k}  ${v.h}rem  ${v.fit.join(' ')}${v.bad.size ? '  EDGE ' + [...v.bad].join(' ') : ''}`);
  await b.close();
})();
