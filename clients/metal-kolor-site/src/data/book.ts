// The review book on the homepage. Only reviews that already stand on the site (recenzije, vuna, drvo, zidovi), word for word with their own
// spelling; "[…]" = shortened there too. No words = five stars and nothing written, dated as on the site.
export type Page = { n: string; d: string; iso: string; q?: string; note?: string };
export const BOOK: Page[] = [
  { n: 'Bojan Bojan', d: '6. 1. 2025.', iso: '2025-01-06', note: 'prebačeno u latinicu', q: 'Jedna od najbolje snabdevenih farbara u okolini, cene i usluge top!! 💪🏻 Vlasnik radnje kao i njegovi radnici su uvek na visini zadatka, zaista sve pohvale od ABL PARKETA! Svaka preporuka za ovo mesto!! 👏🏻👏🏻🇷🇸' },
  { n: 'Danilo Bokić', d: '9. 7. 2018.', iso: '2018-07-09', q: 'Sjajna usluga, cene najpovoljnije u Rumi i okolini!' },
  { n: 'Goran Pavlovic', d: '15. 3. 2022.', iso: '2022-03-15', q: 'Odlicna prodavnica ima svega od materiala I alata, prava majstorska radnja' },
  { n: 'Radovan Mijatovic', d: '22. 10. 2025.', iso: '2025-10-22' },
  { n: 'Nebojša Jović', d: '6. 11. 2025.', iso: '2025-11-06', q: 'Dobro snabdevena radnja za potrebe gradjevinske struke. Ljubazno i profesionalno osoblje.' },
  { n: 'Marko Jurisic', d: '12. 10. 2026.', iso: '2026-10-12', q: 'Ubedlijvo najbolji' },
  { n: 'Jasna Jancic', d: '24. 5. 2023.', iso: '2023-05-24' },
  { n: 'Lazar Tadic', d: '22. 12. 2023.', iso: '2023-12-22', q: 'Ozbiljna farbara,širok asortiman robe i dobra usluga. Preporuke !' },
  { n: 'Miodrag Tabaković', d: '23. 11. 2024.', iso: '2024-11-23', q: 'Svaka cast, svaka saradnja, za svaku pohvalu' },
  { n: 'Meme Ruma', d: '2026.', iso: '2026' },
  { n: 'Bosko Jovanovic', d: '14. 3. 2025.', iso: '2025-03-14', q: 'Raznovrsnost robe osoblje ljubazno. Cene na nivou. 💪👍🔨MACOLA' },
  { n: 'Joca Joca', d: '8. 9. 2025.', iso: '2025-09-08', q: 'Super saradnja' },
  { n: 'Predrag Kuckovic', d: '20. 9. 2025.', iso: '2025-09-20' },
  { n: 'Jelena Culibrk', d: '24. 6. 2018.', iso: '2018-06-24', q: 'Dobar izbor robe, nize cene, kvalitetna usluga. […]' },
  { n: 'Jasenka Predarski', d: '2024.', iso: '2024' },
  { n: 'Dalibor Bajić', d: '9. 6. 2025.', iso: '2025-06-09', q: 'Odlična usluga...' },
  { n: 'riki arci', d: '5. 10. 2022.', iso: '2022-10-05', q: 'Ok' },
  { n: 'Danijela Bogdanovic Kricka', d: '2022.', iso: '2022' },
];
