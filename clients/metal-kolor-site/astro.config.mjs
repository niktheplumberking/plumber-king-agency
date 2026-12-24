// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { PENDING } from './src/data/pending.mjs';

const SITE = (process.env.SITE_URL || 'https://metal-kolor.rs').replace(/\/$/, '');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (p) => !/\/(hvala|404)\/?$/.test(p) && !PENDING.includes(new URL(p).pathname) })],
  image: { responsiveStyles: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
