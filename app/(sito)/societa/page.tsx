import type { Metadata } from 'next';
import Link from 'next/link';
import { fotoStoriche } from '@/lib/contenuti';
import { MISURE, srcSetDi } from '@/lib/foto';
import { statistiche } from '@/lib/record';
import Contatore from '@/components/Contatore';
import Nastro from '@/components/Nastro';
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
  { nome: 'Impegno', testo: 'Ci si allena con costanza, dal primo giro di pista alla gara più importante della stagione.' },
  { nome: 'Rispetto', testo: 'Per i compagni, gli avversari, i tecnici, i giudici e il campo che ci ospita.' },
  { nome: 'Condivisione', testo: 'Piccoli, assoluti e master sulla stessa pista: chi ha più esperienza la passa a chi arriva.' },
  { nome: 'Divertimento', testo: 'Al campo si viene prima di tutto perché correre, saltare e lanciare è bello.' },
];

const TAPPE: Array<Omit<Tappa, 'foto'> & { da: number }> = [
  {
    da: 1895,
    quando: '1895',
    titolo: 'La Ginnastica Iriense',
    testo: "Nasce la Società Ginnastica Iriense. L'atletica leggera ne è una sezione fin dai primi anni del Novecento.",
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
    testo: "Comincia l'attività federale ufficiale: è la società come la conosciamo oggi.",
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
              testo="Una società nata da una palestra di fine Ottocento, cresciuta su una pista di periferia e diventata una famiglia di oltre centocinquanta atleti. Ecco chi siamo, in numeri."
            />
            <div className="bento">
              <div className="fb bento__grande" data-anim>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="fb__img" src="/foto/partenza-di-gruppo-maschile.jpg" srcSet={srcSetDi('/foto/partenza-di-gruppo-maschile.jpg')} sizes="(min-width: 1000px) 560px, 100vw" alt="" loading="lazy" decoding="async" />
                <span className="bento__num"><Contatore a={71} /></span>
                <span className="bento__cosa">anni di attività federale, dal 1955</span>
              </div>
              <div className="bento__tile bento__tile--azzurro" data-anim>
                <span className="bento__num"><Contatore a={150} dopo="+" /></span>
                <span className="bento__cosa">atleti tesserati, dai 3 anni ai master</span>
              </div>
              <div className="bento__tile" data-anim>
                <span className="bento__num"><Contatore a={100} dopo="+" /></span>
                <span className="bento__cosa">ragazzi ai corsi di avviamento</span>
              </div>
              <Link href="/record" className="bento__tile bento__tile--scuro" data-anim>
                <span className="bento__num"><Contatore a={rec.totale} /></span>
                <span className="bento__cosa">record sociali: scopri chi li detiene</span>
              </Link>
              <div className="fb bento__foto" data-anim>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="fb__img" src="/foto/corsie-della-pista.jpg" srcSet={srcSetDi('/foto/corsie-della-pista.jpg', 800)} sizes="(min-width: 1000px) 300px, 50vw" alt="" loading="lazy" decoding="async" />
                <span className="bento__num"><Contatore a={50} dopo="+" /></span>
                <span className="bento__cosa">anni sulla pista del Campo Giovani</span>
              </div>
            </div>
          </section>

          <section id="valori" className="fb fb--valori">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fb__img" src="/foto/la-squadra-maschile.jpg" srcSet={srcSetDi('/foto/la-squadra-maschile.jpg')} sizes={MISURE.colonna} alt="" loading="lazy" decoding="async" />
            <h2 className="fb__titolo">I nostri valori</h2>
            <dl className="valori2">
              {VALORI.map((v) => (
                <div key={v.nome}>
                  <dt>{v.nome}</dt>
                  <dd>{v.testo}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="soc__nastro"><Nastro /></div>

          <section id="storia" className="soc__sez">
            <h2 className="title-xl">La nostra storia</h2>
            <p className="soc__intro">Dalla Ginnastica Iriense di fine Ottocento alla squadra di oggi. Usa le frecce o tocca un anno per andare avanti.</p>
            <TimelineStoria tappe={tappe} />
          </section>

          <section id="squadra" className="soc__sez">
            <h2 className="title-xl">La squadra</h2>
            <p className="soc__intro">Oltre 150 atleti in tre gruppi, sulla stessa pista.</p>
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
