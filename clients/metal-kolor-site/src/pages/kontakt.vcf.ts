// "Sačuvajte kontakt": the shop as a phone contact. Facts only from data/site.ts.
import { SITE } from '../data/site';
export const GET = ({ site }: { site?: URL }) => new Response(['BEGIN:VCARD', 'VERSION:3.0', 'N:;Farbara Metal Kolor;;;', 'FN:Farbara Metal Kolor', 'ORG:Farbara Metal Kolor', `TEL;TYPE=CELL,VOICE:${SITE.intl}`, `EMAIL:${SITE.email}`,
  `ADR;TYPE=WORK:;;${SITE.street};${SITE.city};;${SITE.zip};Srbija`, `URL:${new URL('/', site)}`, `NOTE:Radnim danima ${SITE.hours.week.join('–')}\\, subotom ${SITE.hours.sat.join('–')}`, 'END:VCARD', ''].join('\r\n'), { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
