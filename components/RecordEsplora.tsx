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
  primatisti,
}: {
  righe: RigaRecord[];
  fasce: readonly string[];
  primatisti: Array<{ atleta: string; n: number; gare: string }>;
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

  const cerca = (nome: string) => {
    setTesto(nome);
    setSettore('');
    setFascia('');
    setQuanti(PASSO);
    document.getElementById('cerca')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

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
      <section style={{ padding: 'clamp(30px,5vw,60px) 0' }}>
        <div className="wrap">
          <div className="rule-top">
            <h2 className="title-lg">Chi ne ha di più</h2>
            <p style={{ margin: '14px 0 0', fontSize: 17, color: 'var(--muted)', maxWidth: 620 }}>
              Il podio di chi detiene più record individuali ancora imbattuti. Tocca un nome per vedere tutti i suoi primati.
            </p>
            <div className="podio">
              {[1, 0, 2].map((pos) => {
                const p = primatisti[pos];
                if (!p) return null;
                return (
                  <button type="button" key={p.atleta} className={`podio__gradino podio__gradino--${pos + 1}`} onClick={() => cerca(p.atleta)}>
                    <span className="podio__nome">{p.atleta}</span>
                    <span className="podio__gare">{p.gare}</span>
                    <span className="podio__blocco">
                      <span className="podio__n">{p.n}</span>
                      <span className="podio__rec">record</span>
                    </span>
                  </button>
                );
              })}
            </div>
            {primatisti.length > 3 && (
              <ol className="primatisti" start={4}>
                {primatisti.slice(3).map((p) => (
                  <li key={p.atleta}>
                    <button type="button" onClick={() => cerca(p.atleta)}>
                      <span className="primatisti__n mono">{p.n}</span>
                      <span>
                        <span className="primatisti__nome">{p.atleta}</span>
                        <span className="primatisti__gare">{p.gare}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>

      <section id="cerca" style={{ padding: 'clamp(30px,5vw,60px) 0', scrollMarginTop: 80 }}>
        <div className="wrap">
          <div className="rule-top">
            <h2 className="title-lg">Tutti i record</h2>

            <div className="record-filtri">
              <label className="field" style={{ flex: '1 1 min(100%,320px)' }}>
                <span className="sr-only">Cerca un atleta, una gara o un anno</span>
                <input
                  className="input"
                  type="search"
                  value={testo}
                  onChange={(e) => {
                    setTesto(e.target.value);
                    setQuanti(PASSO);
                  }}
                  placeholder="Cerca un atleta, una gara o un anno"
                />
              </label>
              <label className="field">
                <span className="sr-only">Ordina</span>
                <select className="input" value={ordine} onChange={(e) => setOrdine(e.target.value as Ordine)}>
                  <option value="categoria">Per categoria</option>
                  <option value="vecchi">Dal più vecchio</option>
                  <option value="recenti">Dal più recente</option>
                </select>
              </label>
            </div>

            <div className="record-chip" role="group" aria-label="Settore">
              {([['', 'Tutti'], ['F', 'Femminile'], ['M', 'Maschile']] as const).map(([v, l]) => (
                <button key={l} type="button" className={`chip${settore === v ? ' chip--on' : ''}`} aria-pressed={settore === v} onClick={() => { setSettore(v); setQuanti(PASSO); }}>
                  {l}
                </button>
              ))}
              <span className="record-chip__sep" aria-hidden="true" />
              {['', ...fasce].map((f) => (
                <button key={f || 'tutte'} type="button" className={`chip${fascia === f ? ' chip--on' : ''}`} aria-pressed={fascia === f} onClick={() => { setFascia(f); setQuanti(PASSO); }}>
                  {f || 'Ogni età'}
                </button>
              ))}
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
