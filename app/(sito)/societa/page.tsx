import type { Metadata } from 'next';
import Link from 'next/link';
import { fotoStoriche } from '@/lib/contenuti';
import { MISURE, srcSetDi } from '@/lib/foto';
import { statistiche } from '@/lib/record';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: '/societa' },
  title: 'La società',
  description:
    "Settant'anni di corsa, salti e lanci: i valori, la storia dal 1895 a oggi, la squadra e lo staff dell'Atletica Iriense Voghera.",
};

const ANCORE = [
  { id: 'valori', label: 'Valori' },
  { id: 'storia', label: 'Storia' },
  { id: 'squadra', label: 'La squadra' },
];

const VALORI = [
  { nome: 'Impegno', testo: 'Ci si allena con costanza, dal primo giro di pista alla gara più importante della stagione.' },
  { nome: 'Rispetto', testo: 'Per i compagni, gli avversari, i tecnici, i giudici e il campo che ci ospita.' },
  { nome: 'Condivisione', testo: 'Piccoli, assoluti e master sulla stessa pista: chi ha più esperienza la passa a chi arriva.' },
  { nome: 'Divertimento', testo: 'Al campo si viene prima di tutto perché correre, saltare e lanciare è bello.' },
];

const TAPPE = [
  {
    quando: '1895',
    titolo: 'La Ginnastica Iriense',
    testo: "Nasce la Società Ginnastica Iriense. L'atletica leggera ne è una sezione fin dai primi anni del Novecento.",
  },
  {
    quando: "Anni '30 e '40",
    titolo: 'I primi talenti',
    testo:
      'Arnaldi e Dallera negli ostacoli, Discalzo nel giavellotto, Crosignani nel mezzofondo, Silvani nella velocità. Poi due campioni italiani: Alessandro Bettaglio nel triplo, anche in azzurro, e Armando Prassoli nel martello.',
  },
  {
    quando: '1955',
    titolo: "Nasce l'Atletica Iriense",
    testo: "Comincia l'attività federale ufficiale: è la società come la conosciamo oggi.",
  },
  {
    quando: "Anni '70",
    titolo: 'Il Campo Giovani',
    testo:
      "Arriva la nuova pista e una lunga stagione di successi: l'ostacolista Luigi Scevola, il velocista Italo Chiesa, il discobolo Carlo Prassoli, la 4×100 ai vertici nazionali. Nel 1972 nasce la sezione femminile.",
  },
  {
    quando: "Anni '90",
    titolo: 'Il Progetto Giovani',
    testo:
      "Con la pista sintetica l'atletica entra nelle scuole. Oggi i corsi di avviamento contano oltre cento ragazzi, e alcuni sono arrivati ai palcoscenici nazionali.",
  },
  {
    quando: '2012',
    titolo: 'Run for Parkinson',
    testo:
      "Si aggiunge alle gare che la società organizza da sempre: Campionati Italiani giovanili e amatori, Trofeo Prassoli dei lanci, Criterium Mondiale di Marcia, Vivicittà.",
  },
  {
    quando: 'Oggi',
    titolo: "Settant'anni",
    testo:
      'Oltre 150 atleti di ogni età. Ogni cinque anni festeggiamo con la staffetta 100×1000: cento chilometri passati di mano in mano, dalle giovani leve alle vecchie glorie.',
  },
];

const ANIME = [
  {
    nome: 'Settore giovanile',
    testo: 'I corsi di avviamento, dai 3 ai 15 anni, divisi per età con il proprio tecnico.',
    link: { href: '/corsi', label: 'I corsi' },
  },
  {
    nome: 'Settore assoluto',
    testo: 'Gli agonisti che gareggiano in pista, su strada e nei cross: velocità, mezzofondo, salti e lanci.',
    link: { href: '/corsi/orari#assoluti', label: 'Orari degli assoluti' },
  },
  {
    nome: 'Amatori e master',
    testo: 'Un gruppo numeroso che corre tutto l’anno su strada, nei trail e in pista, e sale sul podio a ogni età.',
    link: { href: '/corsi/orari#adulti', label: 'Correre da adulti' },
  },
];

export default async function SocietaPage() {
  const storiche = await fotoStoriche(5);
  const rec = statistiche(2026);

  return (
    <main>
      <section className="page-head" style={{ paddingBottom: 'clamp(24px,4vw,40px)' }}>
        <div className="wrap">
          <div className="eyebrow">La società</div>
          <h1 className="display" style={{ fontSize: 'clamp(44px,8.5vw,132px)', maxWidth: '14ch' }}>
            Settant&apos;anni di corsa, salti e lanci
          </h1>
          <p className="lead">
            Dal 1955 al Campo Giovani di Voghera: una sola squadra bianco-azzurra, dai bambini di tre anni ai master.
          </p>
          <nav className="anchors" aria-label="Sezioni della pagina">
            {ANCORE.map((a) => (
              <a key={a.id} href={`#${a.id}`}>{a.label}</a>
            ))}
            <Link href="/record">Record</Link>
          </nav>
        </div>
      </section>

      <section id="valori" style={{ padding: 'clamp(16px,3vw,30px) 0', scrollMarginTop: 80 }}>
        <div className="wrap">
          <div className="valori">
            <h2 className="valori__titolo">In cosa crediamo</h2>
            <ul>
              {VALORI.map((v) => (
                <li key={v.nome}>
                  <h3>{v.nome}</h3>
                  <p>{v.testo}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="storia" style={{ padding: 'clamp(40px,6vw,80px) 0 clamp(20px,4vw,40px)', scrollMarginTop: 80 }}>
        <div className="wrap">
          <div className="rule-top">
            <h2 className="title-xl">La nostra storia</h2>
            <ol className="tappe">
              {TAPPE.map((t) => (
                <li key={t.quando}>
                  <span className="tappe__quando mono">{t.quando}</span>
                  <div>
                    <h3>{t.titolo}</h3>
                    <p>{t.testo}</p>
                  </div>
                </li>
              ))}
            </ol>

            {storiche.length > 0 && (
              <div style={{ marginTop: 40 }}>
                <h3 className="label" style={{ margin: 0 }}>Dall&apos;archivio della società</h3>
                <div className="archive-strip">
                  {storiche.map((f) => (
                    <figure key={f.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.src} srcSet={srcSetDi(f.src, 800)} sizes={MISURE.miniatura} alt={f.title} loading="lazy" decoding="async" />
                      <figcaption>{f.year}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="squadra" style={{ padding: 'clamp(30px,5vw,60px) 0', scrollMarginTop: 80 }}>
        <div className="wrap">
          <div className="rule-top">
            <h2 className="title-xl">La squadra</h2>
            <div className="anime">
              {ANIME.map((a) => (
                <div key={a.nome} className="anime__item">
                  <h3>{a.nome}</h3>
                  <p>{a.testo}</p>
                  <Link href={a.link.href}>{a.link.label}</Link>
                </div>
              ))}
            </div>

            <div className="photo" style={{ height: 'clamp(220px,36vw,420px)', marginTop: 28 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/foto/podio-master-maschile.jpg" srcSet={srcSetDi('/foto/podio-master-maschile.jpg')} sizes={MISURE.piena} alt="Master dell'Iriense sul podio" loading="lazy" decoding="async" />
            </div>

            <h3 className="label" style={{ margin: '40px 0 0' }}>Lo staff</h3>
            <div style={{ marginTop: 10, borderTop: '1px solid var(--line)' }}>
              <div className="staff-row"><span>Presidente</span><span>Lorenzo Somenzini</span></div>
              <div className="staff-row"><span>Direzione tecnica</span><span>Barbara Volpini · Federica Strada</span></div>
              <div className="staff-row">
                <span>Tecnici</span>
                <span style={{ fontWeight: 400, fontSize: 17, color: 'rgba(20,22,26,.75)', letterSpacing: 0 }}>
                  Ogni gruppo ha il suo: li trovi in <Link href="/corsi/orari" style={{ textDecoration: 'underline' }}>gruppi e orari</Link>.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(10px,2vw,20px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <Link href="/record" className="record-invito">
            <span className="record-invito__num">{rec.totale}</span>
            <span>
              <span className="record-invito__titolo">Record sociali</span>
              <span className="record-invito__testo">
                Il più vecchio resiste dal {rec.longevo?.anno}. Cerca il tuo nome tra i primati della società.
              </span>
            </span>
            <span className="btn btn--light">Vedi i record</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
