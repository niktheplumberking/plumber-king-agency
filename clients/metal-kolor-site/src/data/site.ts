// The only place for facts. Copy may use nothing that is not here or in the approved design.
export const SITE = {
  name: 'Metal Kolor', legal: 'BOŠKO PETRUŠIĆ PR METAL KOLOR 84', mb: '64603060', pib: '110039273', founded: '2017',
  phone: '064 852 0101', tel: 'tel:+381648520101', intl: '+381648520101', email: 'office@metal-kolor.rs',
  street: 'Augusta Cesarca 50k', zip: '22400', city: 'Ruma', geo: { lat: 45.0001027, lng: 19.8344995 },
  hours: { week: [7, 16], sat: [7, 13] },
  rating: { value: '4,8', count: 52, date: '22. 12. 2026.', five: 46 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Farbara%20METAL%20KOLOR%20Ruma',
  nav: 'https://www.google.com/maps/dir/?api=1&destination=Farbara%20METAL%20KOLOR%2C%20Augusta%20Cesarca%2050k%2C%20Ruma',
  viber: 'viber://chat?number=%2B381648520101',
  instagram: 'https://www.instagram.com/farbara_metalkolor_ruma/', facebook: 'https://www.facebook.com/metalkolor',
} as const;

/** What the site shows. A launch build (PUBLIC_NOINDEX=false) stops while something shown here is not in CLEARED, see launchCheck. */
export const SHOW = { bager: true, viber: true, hidroizolacija: true, vuna: true, keramika: true };
export const CLEARED = { bager: false, viber: false, hidroizolacija: false, vuna: false, keramika: false };
/** Days the shop is closed outside the weekly hours: '2027-01-01', ... Used by the sign and by the schema. */
export const CLOSED_DAYS: string[] = [];
export function launchCheck(pending: string[], form?: string) {
  const open = [...Object.keys(SHOW).filter((k) => SHOW[k as keyof typeof SHOW] && !CLEARED[k as keyof typeof CLEARED]), ...(pending.length ? [`${pending.length} unbuilt pages`] : []), ...(CLOSED_DAYS.length ? [] : ['CLOSED_DAYS (public holidays, from the owner)']), ...(form ? [] : ['PUBLIC_FORM_ENDPOINT'])];
  if (open.length) throw new Error(`Not ready for launch: ${open.join(', ')}`);
}

export const NAV = [
  { t: 'Ton karta', h: '/ton-karta-maxima/' }, { t: 'Dostava', h: '/dostava/' },
  ...(SHOW.bager ? [{ t: 'Bager', h: '/bager-usluge-ruma/' }] : []),
  { t: 'Za majstore', h: '/za-majstore/' }, { t: 'Saveti', h: '/saveti/' }, { t: 'Kontakt', h: '/kontakt/' },
];
export const CATALOG = [
  { img: 'goods-pails', t: 'Boje za zidove', s: 'Boja, glet i ton karta', h: '/boje-za-zidove/' },
  { img: 'goods-cans', t: 'Boje za drvo i metal', s: 'Lazure, lakovi, osnovne boje', h: '/boje-za-drvo-metal-i-beton/' },
  { img: 'goods-eps', t: 'Fasadni stiropor', s: 'Table iz magacina', h: '/fasadni-stiropor/' },
  { img: 'goods-bags', t: 'Lepak i glet masa', s: 'Na paleti, u džakovima', h: '/lepak-i-glet-masa/' },
  { img: 'goods-gutter', t: 'Oluci', s: 'Oluci, kolena i nosači', h: '/oluci-i-limovi-ruma/' },
  { img: 'goods-rolls', t: 'Tapete i dekorativa', s: 'Uzorke gledajte u radnji', h: '/katalog/#tapete' },
  { img: 'goods-doorset', t: 'Sobna vrata', s: 'Krilo, štok i lajsne', h: '/sobna-vrata-ruma/' },
  { img: 'goods-tools', t: 'Alat', s: 'Za majstore i kućne radove', h: '/alat-i-pribor/' },
];
/** The page list of the footer. llms.txt uses it too. */
export const FOOT = [
  { t: 'Boja i zid', c: 'g1', l: [['Ceo katalog', '/katalog/'], ['Boje za zidove', '/boje-za-zidove/'], ['Boje za fasadu', '/boje-za-fasadu/'], ['Kulir', '/kulir/'], ['Drvo, metal i beton', '/boje-za-drvo-metal-i-beton/'], ['Toniranje boja', '/toniranje-boja/'], ['Ton karta', '/ton-karta-maxima/']] },
  { t: 'Gradnja', c: 'g2', l: [['Materijal za fasadu', '/materijal-za-fasadu/'], ['Fasadni stiropor', '/fasadni-stiropor/'], ['Gips i suva gradnja', '/gips-ploce-i-suva-gradnja/'], ['Lepak i glet', '/lepak-i-glet-masa/'], ...(SHOW.hidroizolacija ? [['Hidroizolacija', '/hidroizolacija/']] : []), ...(SHOW.vuna ? [['Kamena vuna', '/kamena-vuna-i-zvucna-izolacija/']] : [])] },
  { t: 'Oluci, vrata, alat', c: 'g3', l: [['Oluci i limovi', '/oluci-i-limovi-ruma/'], ['Lajsne', '/zidne-lajsne/'], ['Sobna vrata', '/sobna-vrata-ruma/'], ['Alat', '/alat-i-pribor/'], ...(SHOW.keramika ? [['Keramika', '/keramika-i-sanitarije/']] : [])] },
  { t: 'Radnja', c: 'g4', l: [['Dostava', '/dostava/'], ...(SHOW.bager ? [['Bager', '/bager-usluge-ruma/']] : []), ['Za majstore', '/za-majstore/'], ['Saveti', '/saveti/'], ['Recenzije', '/recenzije/'], ['Galerija', '/galerija/'], ['O nama', '/o-nama/']] },
];
