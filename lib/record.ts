// Record sociali: dati da data/record.json e calcoli per la pagina /record.
// Funzioni pure, usabili sia dal server sia dal browser.
import primatiJson from '@/data/record.json';

export type VoceRecord = { spec: string; perf: string; atleta: string; nascita?: string; anno?: string };
export type CategoriaRecord = { cat: string; voci: VoceRecord[] };

/** Un record con la sua categoria, pronto per filtri e ricerca. */
export type RecordSociale = VoceRecord & { cat: string; settore: 'F' | 'M'; staffetta: boolean };

export const CATEGORIE_RECORD = primatiJson as CategoriaRecord[];

const FEMMINILI = /FEMMINIL|RAGAZZE|CADETTE|ALLIEVE/;

/** Fascia d'età uguale per maschi e femmine: "RAGAZZE" e "RAGAZZI" → "Ragazzi". */
export const FASCE = ['Esordienti', 'Ragazzi', 'Cadetti', 'Allievi', 'Assoluti'] as const;
export function fasciaDi(cat: string): (typeof FASCE)[number] {
  return FASCE.find((f) => cat.startsWith(f.toUpperCase().slice(0, 5))) ?? 'Assoluti';
}

/** Nome della categoria da mostrare: "ESORDIENTI FEMMINILI" → "Esordienti F", "CADETTE" → "Cadette". */
export function categoriaLeggibile(cat: string): string {
  if (cat.startsWith('ESORDIENTI') || cat.startsWith('ASSOLUTO')) return `${fasciaDi(cat)} ${cat.includes('FEMM') ? 'F' : 'M'}`;
  return cat.charAt(0) + cat.slice(1).toLowerCase();
}

/** Titoli e medaglie più recenti, mostrati accanto ai record sociali. */
export type Titolo = { name: string; event: string; cat: string; mark: string; badge: string };
export const TITOLI: Titolo[] = [
  { name: 'Rosanna Rossi', event: '200 m indoor', cat: 'SF70', mark: '38″50', badge: 'Campionessa Italiana Master' },
  { name: 'Edoardo Belino', event: '400 m ostacoli', cat: 'U20', mark: '50″85', badge: 'Record sociale' },
  { name: 'Delia La Barbera', event: '100 m ostacoli', cat: 'U20', mark: '14″33', badge: 'Record provinciale' },
  { name: 'Alberto Casareale', event: '60 m indoor', cat: 'SM', mark: '7″04', badge: 'Primato personale' },
  { name: 'Stefano Ferraris', event: 'Salto in lungo', cat: 'Master', mark: '3,20 m', badge: 'Campione Italiano UISP' },
  { name: 'Rildo Guimaraes', event: 'Maratona di Cape Town', cat: 'Master', mark: '3h33′56″', badge: 'Finisher' },
  { name: 'Andrea Pasquino', event: 'Decathlon', cat: 'SM65', mark: '2788 p', badge: 'Bronzo Italiani Master' },
];

/** "ROSSI MARIO" → "Rossi Mario" */
export const nomeLeggibile = (s: string) =>
  s.replace(/\b([A-ZÀ-Ú])([A-ZÀ-Ú']+)/g, (_m, a: string, b: string) => a + b.toLowerCase());

export const TUTTI_I_RECORD: RecordSociale[] = CATEGORIE_RECORD.flatMap((c) =>
  c.voci.map((v) => ({
    ...v,
    cat: c.cat,
    settore: FEMMINILI.test(c.cat) ? ('F' as const) : ('M' as const),
    staffetta: /\d\s*x\s*\d/i.test(v.spec) || v.atleta.includes(','),
  })),
);

const annoNum = (r: RecordSociale) => (r.anno && /^\d{4}$/.test(r.anno) ? Number(r.anno) : null);

/** Numeri d'insieme per la pagina. `oggi` è l'anno corrente. */
export function statistiche(oggi: number) {
  const datati = TUTTI_I_RECORD.filter((r) => annoNum(r) !== null).sort((a, b) => annoNum(a)! - annoNum(b)!);
  const longevo = datati[0];
  const recenti = datati.filter((r) => annoNum(r) === annoNum(datati[datati.length - 1]));

  // in quale decennio sono stati stabiliti i record ancora in piedi
  const decenni = new Map<number, number>();
  for (const r of datati) {
    const d = Math.floor(annoNum(r)! / 10) * 10;
    decenni.set(d, (decenni.get(d) ?? 0) + 1);
  }

  // chi detiene più record individuali
  const perAtleta = new Map<string, RecordSociale[]>();
  for (const r of TUTTI_I_RECORD) {
    if (r.staffetta) continue;
    perAtleta.set(r.atleta, [...(perAtleta.get(r.atleta) ?? []), r]);
  }
  const primatisti = [...perAtleta.entries()]
    .map(([atleta, voci]) => ({ atleta, voci }))
    .sort((a, b) => b.voci.length - a.voci.length || a.atleta.localeCompare(b.atleta))
    .filter((p) => p.voci.length >= 4);

  return {
    totale: TUTTI_I_RECORD.length,
    atleti: perAtleta.size,
    longevo,
    anniLongevo: longevo ? oggi - annoNum(longevo)! : 0,
    recenti,
    annoRecenti: recenti[0]?.anno,
    decenni: [...decenni.entries()].sort((a, b) => a[0] - b[0]).map(([decennio, n]) => ({ decennio, n })),
    primatisti,
  };
}
