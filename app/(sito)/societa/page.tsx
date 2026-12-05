import type { Metadata } from 'next';
import Link from 'next/link';
import { fotoStoriche } from '@/lib/contenuti';
import { MISURE, srcSetDi } from '@/lib/foto';
import { FASCE, TUTTI_I_RECORD, fasciaDi, statistiche } from '@/lib/record';
import { GRUPPI } from '@/lib/corsi';
import Contatore from '@/components/Contatore';
import TestoProgressivo from '@/components/TestoProgressivo';
import IndiceLaterale from '@/components/IndiceLaterale';
import TimelineStoria, { type Tappa } from '@/components/TimelineStoria';

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: { canonical: '/societa' },
  title: 'La società',
  description:
    "Settant'anni di corsa, salti e lanci: i valori, la storia dal 1895 a oggi, la squadra e lo staff dell'Atletica Iriense Voghera.",
};

const ANCORE = [
  { id: 'numeri', label: 'In numeri' },
  { id: 'valori', label: 'Valori' },
  { id: 'storia', label: 'Storia' },
  { id: 'squadra', label: 'La squadra' },
  { id: 'staff', label: 'Staff' },
  { id: 'primati', label: 'Record' },
];

const VALORI = [
  { icona: 'cronometro', nome: 'Impegno', testo: 'Ci si allena con costanza, dal primo giro di pista alla gara più importante della stagione.' },
  { icona: 'mani', nome: 'Rispetto', testo: 'Per i compagni, gli avversari, i tecnici, i giudici e il campo che ci ospita.' },
  { icona: 'testimone', nome: 'Condivisione', testo: 'Piccoli, assoluti e master sulla stessa pista: chi ha più esperienza la passa a chi arriva.' },
  { icona: 'sorriso', nome: 'Divertimento', testo: 'Al campo si viene prima di tutto perché correre, saltare e lanciare è bello.' },
];


/** Icone a tratto, semplici, una per valore. */
function Icona({ nome }: { nome: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true" className="valore__icona">
      {nome === 'cronometro' && (
        <g {...p}><circle cx="16" cy="18" r="10" /><path d="M16 18l4-5M13 4h6M16 4v4M25 9l2-2" /></g>
      )}
      {nome === 'mani' && (
        <g {...p}><path d="M3 15l5-5 5 2 3-2 4 1 6 4" /><path d="M29 15l-5 5-3-1" /><path d="M8 10l-5 8 6 5 3-2M12 20l3 3 2-1M15 17l4 4 2-1M18 14l4 4" /></g>
      )}
      {nome === 'testimone' && (
        <g {...p}><rect x="11" y="3" width="10" height="26" rx="5" transform="rotate(45 16 16)" /><path d="M5 27l3-3M24 8l3-3" /></g>
      )}
      {nome === 'sorriso' && (
        <g {...p}><circle cx="16" cy="16" r="12" /><path d="M11 19c1.5 2 3 3 5 3s3.5-1 5-3" /><path d="M12 12.5v1M20 12.5v1" /></g>
      )}
    </svg>
  );
}

const TAPPE: Array<Omit<Tappa, 'foto'> & { da: number }> = [
  {
    da: 1895,
    quando: '1895',
    titolo: 'La Ginnastica Iriense',
    testo:
      "A Voghera nasce la Società Ginnastica Iriense. Nei primi anni del Novecento al suo interno prende vita una sezione di atletica leggera: le prime corse, i primi salti, le prime gare tra le città della provincia.",
  },
  {
    da: 1930,
    quando: '1930',
    titolo: 'I primi talenti',
    testo:
      'Tra gli anni Trenta e Quaranta: Arnaldi e Dallera negli ostacoli, Discalzo nel giavellotto, Crosignani nel mezzofondo, Silvani nella velocità. Poi due campioni italiani: Alessandro Bettaglio nel triplo, anche in azzurro, e Armando Prassoli nel martello.',
  },
  {
    da: 1955,
    quando: '1955',
    titolo: "Nasce l'Atletica Iriense",
    testo:
      "Comincia l'attività federale ufficiale con la FIDAL. La sezione diventa una società vera e propria, con i suoi colori bianco-azzurri e i suoi tecnici: è l'Atletica Iriense come la conosciamo oggi.",
  },
  {
    da: 1970,
    quando: '1970',
    titolo: 'Il Campo Giovani',
    testo:
      "Negli anni Settanta arriva la nuova pista e una lunga stagione di successi: l'ostacolista Luigi Scevola, il velocista Italo Chiesa, il discobolo Carlo Prassoli, la 4×100 ai vertici nazionali. Nel 1972 nasce la sezione femminile.",
  },
  {
    da: 1990,
    quando: '1990',
    titolo: 'Il Progetto Giovani',
    testo:
      "Dagli anni Novanta, con la pista sintetica, l'atletica entra nelle scuole. Oggi i corsi di avviamento contano oltre cento ragazzi, e alcuni sono arrivati ai palcoscenici nazionali.",
  },
  {
    da: 2012,
    quando: '2012',
    titolo: 'Run for Parkinson',
    testo:
      "Si aggiunge alle gare che la società organizza da sempre: Campionati Italiani giovanili e amatori, Trofeo Prassoli dei lanci, Criterium Mondiale di Marcia, Vivicittà.",
  },
  {
    da: 2026,
    quando: 'Oggi',
    titolo: "Settant'anni",
    testo:
      'Oltre 150 atleti di ogni età. Ogni cinque anni festeggiamo con la staffetta 100×1000: cento chilometri passati di mano in mano, dalle giovani leve alle vecchie glorie.',
  },
];

const ANIME = [
  {
    nome: 'Settore giovanile',
    foto: '/foto/spinta-sul-blocco.jpg',
    testo: 'I corsi di avviamento, dai 3 ai 15 anni, divisi per età con il proprio tecnico.',
    link: { href: '/corsi', label: 'I corsi' },
  },
  {
    nome: 'Settore assoluto',
    foto: '/foto/via-alla-batteria-100m.jpg',
    testo: 'Gli agonisti che gareggiano in pista, su strada e nei cross: velocità, mezzofondo, salti e lanci.',
    link: { href: '/corsi/orari#assoluti', label: 'Orari degli assoluti' },
  },
  {
    nome: 'Amatori e master',
    foto: '/foto/partenza-dei-master.jpg',
    testo: 'Un gruppo numeroso che corre tutto l’anno su strada, nei trail e in pista, e sale sul podio a ogni età.',
    link: { href: '/corsi/orari#adulti', label: 'Correre da adulti' },
  },
];

export default async function SocietaPage() {
  const storiche = await fotoStoriche(5);
  const rec = statistiche(2026);
  const perFascia = FASCE.map((fascia) => ({ fascia, n: TUTTI_I_RECORD.filter((r) => fasciaDi(r.cat) === fascia).length }));

  // ogni tappa ha una foto: in bianco e nero con il blu sopra, a colori solo "Oggi".
  // Per il periodo del Progetto Giovani si usa la foto d'archivio più vecchia, se c'è.
  const FOTO: Record<string, string> = {
    '1895': '/foto/corsie-della-pista.jpg',
    '1930': '/foto/sprint-lanciato-femminile.jpg',
    '1955': '/foto/partenza-di-gruppo-maschile.jpg',
    '1970': '/foto/via-alla-batteria-100m.jpg',
    '1990': storiche[0]?.src ?? '/foto/spinta-sul-blocco.jpg',
    '2012': '/foto/partenza-dei-master.jpg',
    Oggi: '/foto/la-squadra-maschile.jpg',
  };
  const tappe: Tappa[] = TAPPE.map((t) => {
    const src = FOTO[t.quando] ?? '/foto/corsie-della-pista.jpg';
    return {
      quando: t.quando,
      titolo: t.titolo,
      testo: t.testo,
      foto: { src, srcSet: srcSetDi(src, 1200), alt: '', colore: t.quando === 'Oggi' },
    };
  });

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
        </div>
      </section>

      <div className="wrap soc">
        <aside className="soc__indice">
          <IndiceLaterale voci={ANCORE} />
        </aside>

        <div className="soc__main">
          <section id="numeri" className="soc__numeri">
            <TestoProgressivo
              className="progressivo--soc"
              testo="Una società nata da una palestra di fine Ottocento, cresciuta su una pista di periferia e diventata una famiglia di oltre centocinquanta atleti."
            />
            <div className="numeri3">
              <div className="numeri3__scheda numeri3__scheda--scura" data-anim>
                {/* Icona "directions_run" di Material Symbols (Google, licenza Apache 2.0) */}
                <svg viewBox="0 -960 960 960" width="40" height="40" aria-hidden="true" className="numeri3__icona">
                  <path fill="currentColor" d="M535-70v-209l-108-99-36 159q-3 12-13 18.5t-22 4.5l-208-43q-11-2-18-12t-5-22q2-12 12.5-18t21.5-4l171 34 73-369-100 47v104q0 13-8.5 21.5T273-449q-13 0-21.5-8.5T243-479v-125q0-9 5-16.5t13-11.5l146-61q32-14 45.5-17.5T480-714q20 0 35.5 8.5T542-680l42 67q23 37 60 65.5t86 36.5q13 2 21.5 10.5T760-479q0 12-8.5 21t-20.5 7q-57-6-102.5-36.5T543-573l-39 158 81 75q5 5 7.5 10.5T595-318v248q0 13-8.5 21.5T565-40q-13 0-21.5-8.5T535-70Zm-46.5-705.5Q467-797 467-827t21.5-51.5Q510-900 540-900t51.5 21.5Q613-857 613-827t-21.5 51.5Q570-754 540-754t-51.5-21.5Z" />
                </svg>
                <p className="numeri3__frase">
                  <span>Una pista di atletica completa</span> al Campo Giovani di Voghera, <span>con velocità, salti e lanci</span> per ogni età.
                </p>
              </div>

              <Link href="/corsi" className="numeri3__scheda numeri3__foto" data-anim>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/foto/spinta-sul-blocco.jpg" srcSet={srcSetDi('/foto/spinta-sul-blocco.jpg', 800)} sizes="(min-width: 1000px) 320px, 100vw" alt="Un ragazzo parte dai blocchi" loading="lazy" decoding="async" />
                <span className="numeri3__pillola">Corsi dai 3 anni</span>
              </Link>

              <Link href="/record" className="numeri3__scheda numeri3__scheda--chiara" data-anim>
                <span className="numeri3__num"><Contatore a={rec.totale} /></span>
                <span className="numeri3__titolo">Record sociali</span>
                <span className="numeri3__sotto">Primati ancora imbattuti, dagli Esordienti agli Assoluti.</span>
                <span className="puntini" role="list" aria-label="Record per fascia d'età">
                  {perFascia.map((f) => (
                    <span className="puntini__riga" role="listitem" key={f.fascia}>
                      <span className="puntini__nome">{f.fascia}</span>
                      <span className="puntini__punti" aria-hidden="true">
                        {Array.from({ length: Math.round(f.n / 5) }, (_, k) => (
                          <i key={k} style={{ ['--k' as string]: k }} />
                        ))}
                      </span>
                      <span className="puntini__n">{f.n}</span>
                    </span>
                  ))}
                </span>
              </Link>
            </div>

            <h3 className="numeri4__titolo">Qualche numero in più</h3>
            <dl className="numeri4">
              <div><dt><Contatore da={1895} a={1955} /></dt><dd>Anno della prima gara federale</dd></div>
              <div><dt><Contatore a={150} dopo="+" /></dt><dd>Atleti tesserati</dd></div>
              <div><dt><Contatore a={GRUPPI.length + 1} /></dt><dd>Gruppi di allenamento, più gli adulti</dd></div>
              <div><dt>3–99</dt><dd>Anni: l&apos;età di chi corre con noi</dd></div>
            </dl>
          </section>

          <section id="valori" className="soc__sez">
            <h2 className="title-xl">I nostri valori</h2>
            <p className="soc__intro">
              Sono le quattro parole che i tecnici ripetono dal primo allenamento dei più piccoli fino agli assoluti. Non sono uno slogan:
              sono il modo in cui ci si comporta in pista, in gara e negli spogliatoi.
            </p>
            <ul className="valori3">
              {VALORI.map((v) => (
                <li key={v.nome} data-anim>
                  <Icona nome={v.icona} />
                  <h3>{v.nome}</h3>
                  <p>{v.testo}</p>
                </li>
              ))}
            </ul>
          </section>


          <section id="storia" className="soc__sez">
            <h2 className="title-xl">La nostra storia</h2>
            <p className="soc__intro">Dalla Ginnastica Iriense di fine Ottocento alla squadra di oggi: più di un secolo di sport a Voghera, raccontato in sette tappe. Scorri la pagina o tocca un anno.</p>
            <TimelineStoria tappe={tappe} />
          </section>

          <section id="squadra" className="soc__sez">
            <h2 className="title-xl">La squadra</h2>
            <p className="soc__intro">
              Oltre 150 atleti, tre gruppi, una sola pista. I più piccoli imparano giocando, i ragazzi scoprono le specialità, gli
              assoluti gareggiano in pista, su strada e nei cross, i master continuano a farlo a ogni età. Spesso gli allenatori di oggi
              sono stati gli atleti di ieri.
            </p>
            <div className="anime2">
              {ANIME.map((a) => (
                <Link key={a.nome} href={a.link.href} className="fb anime2__item" data-anim>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="fb__img" src={a.foto} srcSet={srcSetDi(a.foto)} sizes="(min-width: 900px) 320px, 100vw" alt="" loading="lazy" decoding="async" />
                  <h3>{a.nome}</h3>
                  <p>{a.testo}</p>
                  <span className="anime2__link">{a.link.label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section id="staff" className="soc__sez">
            <h2 className="title-lg">Lo staff</h2>
            <p className="soc__intro">
              Dietro ogni gara ci sono volontari, dirigenti e tecnici con la qualifica federale, che seguono gli atleti tutto l&apos;anno.
            </p>
            <div style={{ marginTop: 20, borderTop: '1px solid var(--line)' }}>
              <div className="staff-row"><span>Presidente</span><span>Lorenzo Somenzini</span></div>
              <div className="staff-row"><span>Direzione tecnica</span><span>Barbara Volpini · Federica Strada</span></div>
              <div className="staff-row">
                <span>Tecnici</span>
                <span style={{ fontWeight: 400, fontSize: 17, color: 'rgba(20,22,26,.75)', letterSpacing: 0 }}>
                  Ogni gruppo ha il suo: li trovi in <Link href="/corsi/orari" style={{ textDecoration: 'underline' }}>gruppi e orari</Link>.
                </span>
              </div>
            </div>
          </section>

          <section id="primati" className="soc__sez" style={{ paddingBottom: 'clamp(60px,9vw,100px)' }}>
            <Link href="/record" className="fb record-invito">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fb__img" src="/foto/corsie-della-pista.jpg" srcSet={srcSetDi('/foto/corsie-della-pista.jpg')} sizes={MISURE.colonna} alt="" loading="lazy" decoding="async" />
              <span className="record-invito__num">{rec.totale}</span>
              <span>
                <span className="record-invito__titolo">Record sociali</span>
                <span className="record-invito__testo">
                  Il più vecchio resiste dal {rec.longevo?.anno}. Cerca il tuo nome tra i primati della società.
                </span>
              </span>
              <span className="btn btn--light">Vedi i record</span>
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
