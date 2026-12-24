// The only place for facts. Copy may use nothing that is not here or in the approved design.
export const SITE = {
  name: 'Metal Kolor', legal: 'BOŠKO PETRUŠIĆ PR METAL KOLOR 84', mb: '64603060', pib: '110039273', founded: '2017',
  phone: '064 852 0101', tel: 'tel:+381648520101', intl: '+381648520101', email: 'office@metal-kolor.rs',
  street: 'Augusta Cesarca 50k', zip: '22400', city: 'Ruma', geo: { lat: 45.0001027, lng: 19.8344995 },
  hours: { week: [7, 16], sat: [7, 13] },
  rating: { value: '4,8', count: 52, date: '22. 12. 2026.', five: 46 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Farbara%20METAL%20KOLOR%20Ruma',
  nav: 'https://www.google.com/maps/dir/?api=1&destination=45.0001027,19.8344995',
  viber: 'viber://chat?number=%2B381648520101',
  instagram: 'https://www.instagram.com/farbara_metalkolor_ruma/', facebook: 'https://www.facebook.com/metalkolor',
} as const;

/** Launch switches (WIREFRAME.md "Launch switch"). The preview shows the approved design; a line that is still false
 *  in CLEARED must be confirmed by the shop, or switched off in SHOW, before launch. */
export const SHOW = { bager: true, viber: true, delivery: true, hidroizolacija: true, company: true };
export const CLEARED = { bager: false, viber: false, delivery: false, hidroizolacija: false, company: true };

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
