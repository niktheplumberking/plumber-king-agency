// Short facts for AI assistants. Lists only pages that exist.
import type { APIRoute } from 'astro';
import { SITE, CATALOG, NAV } from '../data/site';
import { PENDING } from '../data/pending.mjs';
export const GET: APIRoute = ({ site }) => {
  const seen = new Set<string>();
  const pages = [{ t: 'Početna', h: '/' }, { t: 'Katalog', h: '/katalog/' }, ...CATALOG, ...NAV]
    .filter((p) => !p.h.includes('#') && !PENDING.includes(p.h) && !seen.has(p.h) && seen.add(p.h));
  return new Response(`# Farbara Metal Kolor, Ruma

> Farbara i građevinski materijal u Rumi: boje i lakovi, toniranje, materijal za fasadu, gips ploče, oluci, sobna vrata i alat.

- Adresa: ${SITE.street}, ${SITE.zip} ${SITE.city}, Srbija
- Telefon: ${SITE.phone} (${SITE.intl})
- E-pošta: ${SITE.email}
- Radno vreme: ponedeljak do petak 7–16, subota 7–13, nedelja zatvoreno
- Google ocena: ${SITE.rating.value} od 5, ${SITE.rating.count} ocene (stanje ${SITE.rating.date})
- Firma: ${SITE.legal}, od ${SITE.founded}.

## Stranice
${pages.map((p) => `- [${p.t}](${new URL(p.h, site)})`).join('\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
