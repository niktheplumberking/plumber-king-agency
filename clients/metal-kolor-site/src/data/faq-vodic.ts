// Questions of the guide "Koliko boje treba za sobu?", word for word from the approved faq.md. The page shows each one where it belongs; Google gets the same words.
// Blank line = new paragraph.
export const Q = {
  pravilna: { q: 'A ako soba nije pravilna?', a: `Trebaju vam metar, papir i nekoliko minuta. Izmerite dužinu svakog zida pri podu i visinu sobe od poda do plafona. Saberite dužine sva četiri zida, pa zbir pomnožite visinom.

U sobi od 4 × 3 metra zidovi su dugački 4 + 3 + 4 + 3, dakle 14 metara. Kad to pomnožite visinom od 2,6 metara, dobijete 36,4 kvadrata zida.

Soba nije pravilna? Izmerite svaki zid posebno, pomnožite mu širinu i visinu, pa na kraju sve saberite. Zid pod kosim krovom podelite na pravougaonik i trougao. Površina trougla je širina puta visina, pa sve podeljeno sa dva.` },
  uticnice: { q: 'Zašto ne računamo utičnice?', a: `Da, veliki otvori se oduzimaju. Prozor od 1,5 × 1,4 metra zauzima 2,1 kvadrat, a vrata od 0,9 × 2 metra još 1,8. Zajedno je to 3,9 kvadrata, pa vam od 36,4 ostaje 32,5.

Sitnice ne računajte. Prekidači i utičnice ne menjaju kupovinu. Ako iza velikog ormara ne krečite, možete da oduzmete i taj deo, ali ga zapišite. Kad ormar jednog dana pomerite, znaćete koliko zida još treba okrečiti.` },
  treci: { q: 'Zašto nekad treba i treći?', a: 'Kad svetlom bojom prelazite preko tamne, kad je nova nijansa vrlo jaka ili kad je zid pun zakrpa. Nov, tek gletovan zid upija više: pitajte nas za podlogu.' },
  deset: { q: 'Zašto računamo sa 10?', a: `Izdašnost kaže koliko kvadrata pokriva jedan litar boje. Piše na kanti, najčešće kao m²/l. Pazite na dve stvari. Prvo, da li se broj odnosi na jedan sloj ili na sve slojeve zajedno. Drugo, da li je izražen po litru ili po kilogramu.

Ako na kanti stoji raspon, računajte sa manjim brojem. Ako je izdašnost već data za dva sloja, površinu nemojte još jednom množiti sa dva.

Zato u proračunu izdašnost upisujete sami. Ne postoji jedan broj za sve boje. U našem primeru stoji 10 samo da biste lakše pratili računanje.` },
  plafon: { q: 'Zašto odvojeno od zidova?', a: `Da. Površina plafona je dužina puta širina sobe: 4 × 3 je 12 kvadrata. U dva sloja to je 24, a sa istom izdašnošću još 2,4 litra.

Ako je plafon beo, a zidovi u boji, vodite ih kao dve stavke na spisku. Ako sve krečite istom bojom, saberite: 6,5 i 2,4 je 8,9 litara.` },
  odjednom: { q: 'Zašto svu boju odjednom?', a: `Proračun retko pogodi tačnu veličinu pakovanja, zato zaokružite naviše. Malo boje dobro je sačuvati za ogrebotine i za zid iza nameštaja. Na poklopac napišite sobu, datum i broj nijanse.

Ako kupujete toniranu boju, uzmite svu količinu odjednom. Dve kante pripremljene u različito vreme mogu malo da se razlikuju na istom zidu.` },
  pre: { q: 'Šta da uradim pre krečenja?', a: `Pomerite nameštaj na sredinu sobe i pokrijte ga folijom. Uklonite boju koja se ljušti, popunite rupe glet masom i sačekajte da se osuši. Zatim zid prešmirglajte i obrišite prašinu, jer se boja na njoj slabo drži. Zakrpe premažite podlogom.

Ako na zidu vidite buđ ili vlažnu mrlju, stanite. Nova boja neće rešiti uzrok, samo će ga sakriti na neko vreme. Prvo pročitajte vodič o buđi i vlazi, pa se vratite na proračun.` },
  saljem: { q: 'Kako da pošaljem proračun?', a: `Napišite mere sobe, broj slojeva, izdašnost i ime boje koju ste gledali. Dodajte da li krečite i plafon i da li je boja tonirana. Ako niste sigurni šta je bilo na zidu, pošaljite i sliku. Iz tih podataka vidimo šta vam treba, pa ne kupujete napamet.

Niste sigurni u mere ili u stanje zida? Pozovite 064 852 0101. Recite da li je zid nov, već krečen ili pun zakrpa i koliku površinu ste dobili.` },
};
export const FAQ = Object.values(Q);
