// Short facts for AI assistants. Lists only pages that exist.
import type { APIRoute } from 'astro';
import { SITE, FOOT } from '../data/site';
import { PENDING } from '../data/pending.mjs';
export const GET: APIRoute = ({ site }) => {
  const seen = new Set<string>();
  const pages = [['Početna', '/'], ...FOOT.flatMap((g) => g.l), ['Koliko boje treba za sobu', '/saveti/koliko-boje-treba/'], ['Kontakt i mapa', '/kontakt/'], ['Podaci o firmi', '/podaci-o-firmi/'], ['Politika privatnosti', '/politika-privatnosti/']]
    .map(([t, h]) => ({ t, h })).filter((p) => !PENDING.includes(p.h) && !seen.has(p.h) && seen.add(p.h));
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
