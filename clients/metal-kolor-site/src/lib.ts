import { SITE, CLOSED_DAYS } from './data/site';
export const abs = (p: string, site: URL) => new URL(p, site).href;
export const store = (site: URL, img: string, logo: string) => ({
  '@type': 'HardwareStore', '@id': abs('/#farbara', site), name: 'Farbara Metal Kolor', alternateName: ['Metal Kolor', 'Metal Kolor Ruma', 'Farbara Metal Kolor Ruma'], legalName: SITE.legal,
  url: abs('/', site), image: img, logo, telephone: SITE.intl, email: SITE.email, taxID: SITE.pib, slogan: 'Kod nas kupuju majstori!',
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, postalCode: SITE.zip, addressRegion: 'Vojvodina', addressCountry: 'RS' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng }, hasMap: 'https://www.google.com/maps?cid=327749169783341188',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '16:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '13:00' }],
  ...(CLOSED_DAYS.length ? { specialOpeningHoursSpecification: CLOSED_DAYS.map((d) => ({ '@type': 'OpeningHoursSpecification', validFrom: d, validThrough: d, opens: '00:00', closes: '00:00' })) } : {}),
  areaServed: { '@type': 'City', name: 'Ruma' },
  sameAs: [SITE.instagram, SITE.facebook].filter(Boolean),
});
/** Questions for Google: exactly the words that stand on the page. In the page file: jsonld={[faqLd(FAQ, Astro.url.pathname, Astro.site!)]} */
export const faqLd = (list: { q: string; a: string }[], path: string, site: URL) => ({ '@type': 'FAQPage', '@id': abs(`${path}#pitanja`, site), mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
