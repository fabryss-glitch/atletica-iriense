import type { Metadata } from 'next';
import Link from 'next/link';
import { AMATORI, ASSOLUTI, GRUPPI } from '@/lib/corsi';
import { MODULO_ISCRIZIONE } from '@/lib/link';
import ApriDaAncora from '@/components/ApriDaAncora';

export const metadata: Metadata = {
  title: 'Gruppi e orari dei corsi',
  description:
    'Gruppi della stagione 2026-2027 al Campo Giovani di Voghera: categoria, anni di nascita, tecnico, giorni e orari. Dagli Esordienti agli Assoluti, più il corso per adulti.',
  alternates: { canonical: '/corsi/orari' },
};

// Tutte le righe della tabella, Assoluti compresi.
const RIGHE = [
  ...GRUPPI,
  {
    cat: 'Assoluti',
    anni: '2011 e prima',
    tecnico: ASSOLUTI.tecnici,
    quando: `${ASSOLUTI.discipline}: ${ASSOLUTI.quando.charAt(0).toLowerCase()}${ASSOLUTI.quando.slice(1)}`,
    dove: 'Campo Giovani',
  },
];

const ancora = (cat: string) => cat.toLowerCase().replace(/\s+/g, '-');

export default function OrariPage() {
  return (
    <main>
      <section className="page-head">
        <div className="wrap">
          <div className="eyebrow">
            <Link href="/corsi" style={{ color: 'inherit' }}>Corsi</Link> · Stagione 2026-2027
          </div>
          <h1 className="display" style={{ fontSize: 'clamp(46px,9vw,130px)' }}>
            Gruppi
            <br />e orari
          </h1>
          <p className="lead">
            Ogni gruppo ha il suo tecnico. Cerca l&apos;anno di nascita e trovi giorni, orari e dove ci alleniamo.
          </p>
          <nav aria-label="Vai al gruppo" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 26 }}>
            {RIGHE.map((g) => (
              <a key={g.cat} href={`#${ancora(g.cat)}`} className="chip">
                {g.cat} <span className="mono">{g.anni}</span>
              </a>
            ))}
            <a href="#adulti" className="chip">Adulti <span className="mono">over 35</span></a>
          </nav>
        </div>
      </section>

      <section style={{ padding: 'clamp(16px,3vw,30px) 0' }}>
        <div className="wrap">
          <div className="thead gruppi__thead">
            <span style={{ flex: '1 1 200px', minWidth: 0 }}>Categoria e tecnico</span>
            <span style={{ flex: '0 0 130px' }}>Nati nel</span>
            <span style={{ flex: '1 1 260px', minWidth: 0 }}>Quando e dove</span>
          </div>
          {RIGHE.map((g) => (
            <div id={ancora(g.cat)} key={g.cat} className="gruppo-voce">
              {/* computer: una riga della tabella */}
              <div className="trow gruppo">
                <span style={{ flex: '1 1 200px', minWidth: 0 }}>
                  <span className="gruppo__cat">{g.cat}</span>
                  <span className="gruppo__tecnico">{g.tecnico}</span>
                </span>
                <span className="mono gruppo__anni">
                  <span className="gruppo__etichetta">Nati nel </span>
                  {g.anni}
                </span>
                <span style={{ flex: '1 1 260px', minWidth: 0, fontSize: 16 }}>
                  {g.quando}
                  <span style={{ display: 'block', fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{g.dove}</span>
                </span>
              </div>
              {/* telefono: una voce dell'accordion */}
              <details className="gruppo-acc">
                <summary>
                  <span className="gruppo-acc__cat">{g.cat}</span>
                  <span className="mono gruppo-acc__anni">{g.anni}</span>
                </summary>
                <dl className="gruppo-acc__corpo">
                  <div><dt>Tecnico</dt><dd>{g.tecnico}</dd></div>
                  <div><dt>Quando</dt><dd>{g.quando}</dd></div>
                  <div><dt>Dove</dt><dd>{g.dove}</dd></div>
                </dl>
              </details>
            </div>
          ))}
          <ApriDaAncora />
          <p style={{ margin: '18px 0 0', fontSize: 14, color: 'var(--muted)' }}>
            Campo Giovani: Via Luigi Barbieri 182, Voghera. Info: <a href="mailto:atleticairiense@gmail.com">atleticairiense@gmail.com</a>
          </p>
        </div>
      </section>

      <section id="adulti" style={{ padding: 'clamp(24px,4vw,44px) 0', scrollMarginTop: 90 }}>
        <div className="wrap">
          <div className="fascia fascia--dark">
            <div className="fascia__body">
              <span className="fascia__age">Over 35</span>
              <h2 className="title-lg">Adulti e amatori</h2>
              <p>
                Ti piace correre e cerchi compagnia, o vuoi solo allenarti per conto tuo al Campo Giovani? Chiama per i costi associativi
                e l&apos;eventuale tesseramento FIDAL:
              </p>
              <p>
                {AMATORI.map((a, i) => (
                  <span key={a.nome}>
                    {i > 0 && ' · '}
                    {a.nome}{' '}
                    <a href={`tel:+39${a.tel.replace(/\s/g, '')}`} className="mono" style={{ color: 'var(--blue-light)', whiteSpace: 'nowrap' }}>
                      {a.tel}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(20px,4vw,40px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <div className="cta-band">
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontWeight: 800, letterSpacing: '-.025em', textTransform: 'uppercase', fontSize: 'clamp(26px,3.6vw,42px)', lineHeight: 1 }}>
                Trovato il gruppo?
              </div>
              <div style={{ fontSize: 15, color: 'rgba(255,255,255,.7)', marginTop: 12 }}>
                Compila il modulo: ti ricontattiamo per la prova e il tesseramento.
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={MODULO_ISCRIZIONE} target="_blank" rel="noopener noreferrer" className="btn btn--light">Modulo di iscrizione</a>
              <Link href="/regolamento" className="btn btn--ghost-light">Regolamento e quote</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
