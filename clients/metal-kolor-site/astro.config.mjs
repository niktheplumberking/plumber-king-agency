// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { PENDING } from './src/data/pending.mjs';

// The browser hears about the motion code at the top of the page instead of after the first small script: the door starts about a second sooner on slow phones.
const preload = { name: 'preload-motion', hooks: { 'astro:build:done': async (/** @type {any} */ { dir }) => {
  const root = fileURLToPath(dir), js = (await readdir(root + '_astro')).filter((f) => /^(motion|site)\..*\.js$/.test(f));
  if (!js.length) throw new Error('preload-motion: no motion or site script found, check the names in _astro');
  const tags = js.map((f) => `<link rel="modulepreload" href="/_astro/${f}">`).join('');
  for (const f of (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'))) {
    const h = await readFile(root + f, 'utf8'); await writeFile(root + f, h.replace('</title>', '</title>' + tags));
  }
} } };

// Pages whose switch in src/data/site.ts (SHOW) is off are not published, and no page may link to a page that is not there.
const show = (readFileSync(new URL('./src/data/site.ts', import.meta.url), 'utf8').match(/SHOW = \{([^}]*)\}/) ?? [])[1] ?? '';
const OFF = Object.entries({ bager: '/bager-usluge-ruma/', hidroizolacija: '/hidroizolacija/', vuna: '/kamena-vuna-i-zvucna-izolacija/', keramika: '/keramika-i-sanitarije/' }).filter(([k]) => new RegExp(`\\b${k}: false`).test(show)).map(([, u]) => u);
const links = { name: 'links', hooks: { 'astro:build:done': async (/** @type {any} */ { dir }) => {
  const root = fileURLToPath(dir); for (const u of OFF) await rm(root + u, { recursive: true, force: true });
  const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html')), bad = new Set(), ids = new Map();
  const html = new Map(await Promise.all(files.map(async (f) => /** @type {[string, string]} */ (['/' + f.replace(/index\.html$/, ''), await readFile(root + f, 'utf8')]))));
  for (const [u, h] of html) ids.set(u, new Set([...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])));
  for (const [u, h] of html) for (const m of h.matchAll(/<a [^>]*href="([^"]*)"/g)) {
    if (/^(https?|tel|mailto|viber):/.test(m[1])) continue;
    const [path, hash] = m[1].split('#'), to = path || u;
    if (/\.\w+$/.test(to)) continue;
    if (!html.has(to) || (hash && !ids.get(to).has(hash))) bad.add(`${u} -> ${m[1] || '(empty)'}`);
  }
  if (bad.size) throw new Error(`links without a target:\n${[...bad].join('\n')}`);
} } };

const SITE = (process.env.SITE_URL || 'https://metal-kolor.rs').replace(/\/$/, '');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [preload, links, sitemap({ filter: (p) => !/\/(hvala|404)\/?$/.test(p) && ![...PENDING, ...OFF].includes(new URL(p).pathname) })],
  image: { responsiveStyles: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
