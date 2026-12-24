/** What goes with which job. Section 2 picks, the board of section 3 shows it (scripts/alat.ts). */
export const JOBS = [
  { id: 'krecim', t: 'Krečim', tools: ['Valjak', 'rešetka', 'četka', 'krep traka', 'folija'] },
  { id: 'gletujem', t: 'Gletujem', tools: ['Špahtle', 'gletarica', 'šmirgla', 'kofa'] },
  { id: 'lepim', t: 'Lepim pločice', tools: ['Nazubljena gletarica', 'krstići', 'gumeni čekić'] },
  { id: 'zaptivam', t: 'Zaptivam', tools: ['Pištolj', 'silikon', 'nož', 'krpa'] },
];
export const line = (j: (typeof JOBS)[number]) => `${j.t}: ${j.tools.join(', ')}`;
