import { SITE } from './data/site';
export const abs = (p: string, site: URL) => new URL(p, site).href;
export const store = (site: URL, img: string, logo: string) => ({
  '@type': 'HardwareStore', '@id': abs('/#farbara', site), name: 'Farbara Metal Kolor', alternateName: 'Metal Kolor', legalName: SITE.legal,
  url: abs('/', site), image: img, logo, telephone: SITE.intl, email: SITE.email, taxID: SITE.pib, slogan: 'Kod nas kupuju majstori!',
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, postalCode: SITE.zip, addressRegion: 'Srem', addressCountry: 'RS' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng }, hasMap: SITE.maps,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '16:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '13:00' }],
  areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng }, geoRadius: '50000' },
  sameAs: [SITE.instagram, SITE.facebook].filter(Boolean),
});
