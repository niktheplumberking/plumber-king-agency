// After the build: removes originals in dist/_astro that no page, style or script mentions (Astro keeps them when pictures are looked up by name).
import { readdirSync, readFileSync, statSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
const D = 'dist', walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const used = new Set();
for (const f of walk(D)) if (/\.(html|css|js|mjs|json|xml|txt|webmanifest|vcf)$/.test(f)) for (const m of readFileSync(f, 'utf8').matchAll(/[\w.@~-]+\.(?:avif|webp|jpe?g|png|svg|woff2?|css|js|mp4)/g)) used.add(m[0]);
let n = 0, b = 0;
for (const f of readdirSync(join(D, '_astro'))) if (/\.(avif|webp|jpe?g|png)$/.test(f) && !used.has(f)) { b += statSync(join(D, '_astro', f)).size; unlinkSync(join(D, '_astro', f)); n++; }
console.log(`prune: ${n} unused pictures removed (${(b / 1e6).toFixed(0)} MB)`);
