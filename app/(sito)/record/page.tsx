import type { Metadata } from 'next';
import Link from 'next/link';
import RecordEsplora, { type RigaRecord } from '@/components/RecordEsplora';
import { MISURE, srcSetDi } from '@/lib/foto';
import { FASCE, TITOLI, TUTTI_I_RECORD, categoriaLeggibile, fasciaDi, nomeLeggibile, statistiche } from '@/lib/record';

export const metadata: Metadata = {
  title: 'Record sociali',
  description:
    "Tutti i record sociali dell'Atletica Iriense Voghera, dagli Esordienti agli Assoluti: cerca un atleta, una gara o un anno. Più i titoli e le medaglie più recenti.",
  alternates: { canonical: '/record' },
};

const ANNO = 2026;

export default function RecordPage() {
  const s = statistiche(ANNO);
  const massimo = Math.max(...s.decenni.map((d) => d.n));
  const decennioTop = s.decenni.find((d) => d.n === massimo)?.decennio ?? 1980;

  const righe: RigaRecord[] = TUTTI_I_RECORD.map((r) => ({
    spec: r.spec,
    perf: r.perf,
    atleta: nomeLeggibile(r.atleta),
    nascita: r.nascita,
    anno: r.anno,
    categoria: categoriaLeggibile(r.cat),
    fascia: fasciaDi(r.cat),
    settore: r.settore,
  }));

  const primatisti = s.primatisti.map((p) => ({
    atleta: nomeLeggibile(p.atleta),
    n: p.voci.length,
    gare: [...new Set(p.voci.map((v) => v.spec))].join(', '),
  }));

  const l = s.longevo;

  return (
    <main>
      <section className="page-head">
        <div className="wrap">
          <div className="eyebrow">Record sociali</div>
          <h1 className="display" style={{ fontSize: 'clamp(46px,9vw,130px)' }}>
            I nostri
            <br />
            record
          </h1>
          <p className="lead">
            {s.totale} primati della società, dagli Esordienti agli Assoluti, stabiliti da {s.atleti} atleti in quasi settant&apos;anni.
            Cerca il tuo nome, una gara o un anno.
          </p>
        </div>
      </section>

      {l && (
        <section style={{ padding: 'clamp(16px,3vw,30px) 0' }}>
          <div className="wrap">
            <div className="fb tabellone">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fb__img" src="/foto/partenza-di-gruppo-maschile.jpg" srcSet={srcSetDi('/foto/partenza-di-gruppo-maschile.jpg')} sizes={MISURE.piena} alt="" fetchPriority="high" decoding="async" />
              <h2 className="tabellone__titolo">Il record più longevo</h2>
              <div className="tabellone__riga">
                <span className="tabellone__tempo mono">{l.perf}</span>
                <span className="tabellone__anni">
                  <b>{s.anniLongevo}</b> anni
                  <br />
                  imbattuto
                </span>
              </div>
              <p className="tabellone__chi">
                {nomeLeggibile(l.atleta)}, {l.spec.toLowerCase()} {categoriaLeggibile(l.cat).toLowerCase()}, {l.anno}.
              </p>
              <p className="tabellone__recenti">
                Il più recente cade nel {s.annoRecenti}: quell&apos;anno ne sono stati battuti {s.recenti.length}.
              </p>
            </div>
          </div>
        </section>
      )}

      <section style={{ padding: 'clamp(40px,6vw,70px) 0 0' }}>
        <div className="wrap">
          <h2 className="title-lg">Record per decennio</h2>
          <p style={{ margin: '14px 0 0', fontSize: 17, color: 'var(--muted)', maxWidth: 620 }}>
            Quando sono stati stabiliti i record ancora imbattuti. Quelli degli anni &apos;{String(decennioTop).slice(2)} sono i più numerosi.
          </p>
          <ol className="colonne" aria-label="Record imbattuti per decennio">
            {s.decenni.map((d) => (
              <li key={d.decennio} style={{ ['--h' as string]: `${(d.n / massimo) * 100}%` }} className={d.decennio === decennioTop ? 'is-top' : undefined}>
                <span className="colonne__n mono">{d.n}</span>
                <span className="colonne__barra" aria-hidden="true" />
                <span className="colonne__anno">&apos;{String(d.decennio).slice(2)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RecordEsplora righe={righe} fasce={FASCE} primatisti={primatisti} />

      <section style={{ padding: 'clamp(30px,5vw,60px) 0' }}>
        <div className="wrap">
          <div className="rule-top">
            <h2 className="title-lg">Titoli e medaglie</h2>
            <p style={{ margin: '14px 0 0', fontSize: 17, color: 'var(--muted)', maxWidth: 620 }}>
              I risultati più recenti nelle gare regionali e nazionali, master compresi.
            </p>
            <div style={{ marginTop: 28 }}>
              {TITOLI.map((r) => (
                <div className="trow" key={r.name + r.event}>
                  <span style={{ flex: '1 1 220px', minWidth: 0 }}>
                    <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontWeight: 800, letterSpacing: '-.02em', textTransform: 'uppercase', fontSize: 'clamp(20px,2.2vw,26px)', lineHeight: 1 }}>{r.name}</span>
                      <span className="badge-cat">{r.cat}</span>
                    </span>
                    <span style={{ display: 'block', fontSize: 15, color: 'var(--muted)', marginTop: 5 }}>{r.event}</span>
                  </span>
                  <span className="mono" style={{ flex: '0 0 110px', fontWeight: 700, fontSize: 19 }}>{r.mark}</span>
                  <span style={{ flex: '0 0 clamp(150px,22vw,230px)', fontSize: 14, fontWeight: 600, color: 'var(--blue)' }}>{r.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(10px,2vw,20px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <div className="cta-band">
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontWeight: 800, letterSpacing: '-.025em', textTransform: 'uppercase', fontSize: 'clamp(26px,3.6vw,42px)', lineHeight: 1 }}>
                Il prossimo record?
              </div>
              <div style={{ fontSize: 15, color: 'rgba(255,255,255,.78)', marginTop: 12 }}>
                Ogni primato di questa pagina è partito da un primo allenamento al Campo Giovani.
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link href="/corsi/orari" className="btn btn--light">Trova il tuo gruppo</Link>
              <Link href="/risultati" className="btn btn--ghost-light">Ultimi risultati</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
