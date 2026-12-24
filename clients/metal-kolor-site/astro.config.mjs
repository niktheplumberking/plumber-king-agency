// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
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

const SITE = (process.env.SITE_URL || 'https://metal-kolor.rs').replace(/\/$/, '');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [preload, sitemap({ filter: (p) => !/\/(hvala|404)\/?$/.test(p) && !PENDING.includes(new URL(p).pathname) })],
  image: { responsiveStyles: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
