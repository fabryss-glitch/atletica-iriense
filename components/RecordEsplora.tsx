'use client';

import { useMemo, useState } from 'react';

/** Riga già pronta dal server: niente JSON dei record nel codice del browser. */
export type RigaRecord = {
  spec: string;
  perf: string;
  atleta: string;
  nascita?: string;
  anno?: string;
  categoria: string;
  fascia: string;
  settore: 'F' | 'M';
};

type Ordine = 'categoria' | 'vecchi' | 'recenti';

const PASSO = 25;
const normalizza = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

export default function RecordEsplora({
  righe,
  fasce,
}: {
  righe: RigaRecord[];
  fasce: readonly string[];
}) {
  const [testo, setTesto] = useState('');
  const [settore, setSettore] = useState<'' | 'F' | 'M'>('');
  const [fascia, setFascia] = useState('');
  const [ordine, setOrdine] = useState<Ordine>('categoria');
  const [quanti, setQuanti] = useState(PASSO);

  const risultati = useMemo(() => {
    const t = normalizza(testo.trim());
    const filtrate = righe.filter(
      (r) =>
        (!settore || r.settore === settore) &&
        (!fascia || r.fascia === fascia) &&
        (!t || normalizza(`${r.atleta} ${r.spec} ${r.anno ?? ''} ${r.categoria}`).includes(t)),
    );
    const anno = (r: RigaRecord) => (r.anno && /^\d{4}$/.test(r.anno) ? Number(r.anno) : NaN);
    if (ordine === 'vecchi') return [...filtrate].sort((a, b) => (anno(a) || 9999) - (anno(b) || 9999));
    if (ordine === 'recenti') return [...filtrate].sort((a, b) => (anno(b) || 0) - (anno(a) || 0));
    return filtrate;
  }, [righe, testo, settore, fascia, ordine]);

  const azzera = () => {
    setTesto('');
    setSettore('');
    setFascia('');
    setOrdine('categoria');
    setQuanti(PASSO);
  };

  const filtriAttivi = Boolean(testo || settore || fascia);

  return (
    <>
      <section id="cerca" style={{ padding: 'clamp(20px,3vw,32px) 0 clamp(30px,5vw,60px)', scrollMarginTop: 80 }}>
        <div className="wrap">
          <div>
            <h2 className="sr-only">Cerca nei record</h2>

            <div className="filtri">
              <label className="filtri__cerca">
                <span className="sr-only">Cerca un atleta, una gara o un anno</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                <input
                  type="search"
                  value={testo}
                  onChange={(e) => {
                    setTesto(e.target.value);
                    setQuanti(PASSO);
                  }}
                  placeholder="Cerca un atleta, una gara o un anno"
                />
              </label>

              <div className="filtri__righe">
                <div className="filtri__gruppo">
                  <span className="filtri__etichetta" id="f-settore">Settore</span>
                  <div className="segmenti" role="group" aria-labelledby="f-settore">
                    {([['', 'Tutti'], ['F', 'Femminile'], ['M', 'Maschile']] as const).map(([v, l]) => (
                      <button key={l} type="button" aria-pressed={settore === v} onClick={() => { setSettore(v); setQuanti(PASSO); }}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filtri__gruppo">
                  <span className="filtri__etichetta" id="f-eta">Età</span>
                  <div className="pillole" role="group" aria-labelledby="f-eta">
                    {['', ...fasce].map((f) => (
                      <button key={f || 'tutte'} type="button" aria-pressed={fascia === f} onClick={() => { setFascia(f); setQuanti(PASSO); }}>
                        {f || 'Tutte'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="filtri__gruppo">
                  <span className="filtri__etichetta" id="f-ordine">Ordine</span>
                  <div className="segmenti" role="group" aria-labelledby="f-ordine">
                    {([['categoria', 'Categoria'], ['vecchi', 'Più vecchi'], ['recenti', 'Più recenti']] as const).map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={ordine === v} onClick={() => setOrdine(v)}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="record-conta" aria-live="polite">
              {risultati.length === 0
                ? 'Nessun record trovato.'
                : `${risultati.length} record`}
              {filtriAttivi && (
                <button type="button" className="link-btn" onClick={azzera}>
                  Togli i filtri
                </button>
              )}
            </p>

            {risultati.length > 0 && (
              <div className="record-tab">
                <div className="thead" style={{ flexWrap: 'nowrap' }}>
                  <span style={{ flex: '0 0 clamp(110px,16vw,170px)' }}>Gara</span>
                  <span style={{ flex: '0 0 clamp(84px,12vw,120px)' }}>Prestazione</span>
                  <span style={{ flex: '1 1 auto', minWidth: 0 }}>Atleta</span>
                  <span style={{ flex: '0 0 56px', textAlign: 'right' }}>Anno</span>
                </div>
                {risultati.slice(0, quanti).map((r, i) => (
                  <div className="trow record-riga" key={`${r.categoria}-${r.spec}-${i}`}>
                    <span style={{ flex: '0 0 clamp(110px,16vw,170px)', minWidth: 0 }}>
                      <span style={{ display: 'block', fontWeight: 700 }}>{r.spec}</span>
                      <span className="record-riga__cat">{r.categoria}</span>
                    </span>
                    <span className="mono" style={{ flex: '0 0 clamp(84px,12vw,120px)', fontWeight: 700, color: 'var(--blue)' }}>{r.perf}</span>
                    <span style={{ flex: '1 1 auto', minWidth: 0 }}>
                      {r.atleta}
                      {r.nascita && r.nascita !== '-' && <span className="record-riga__nato">nato/a nel {r.nascita}</span>}
                    </span>
                    <span className="mono" style={{ flex: '0 0 56px', textAlign: 'right', fontSize: 13, color: 'var(--muted)' }}>{r.anno || '—'}</span>
                  </div>
                ))}
              </div>
            )}

            {risultati.length > quanti && (
              <button type="button" className="btn btn--outline" style={{ marginTop: 24 }} onClick={() => setQuanti((q) => q + PASSO * 2)}>
                Mostra altri {Math.min(PASSO * 2, risultati.length - quanti)}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
