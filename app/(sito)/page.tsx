import Contatore from '@/components/Contatore';
import Nastro from '@/components/Nastro';
import TestoProgressivo from '@/components/TestoProgressivo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { preload } from 'react-dom';
import HeroVideo from '@/components/HeroVideo';
import PostCard from '@/components/PostCard';
import { articoliRecenti } from '@/lib/contenuti';
import { indirizzoSito } from '@/lib/url';
import { MISURE, srcSetDi } from '@/lib/foto';

export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: '/' } };

const FOTO = {
  corsi: '/foto/via-alla-batteria-100m.jpg',
  appuntamenti: '/foto/partenza-dei-master.jpg',
  galleria: '/foto/la-squadra-maschile.jpg',
};


/** Scheda della società per Google (dati strutturati schema.org). */
const SCHEDA = {
  '@context': 'https://schema.org',
  '@type': 'SportsClub',
  name: 'Atletica Iriense Voghera',
  sport: 'Atletica leggera',
  foundingDate: '1955',
  url: indirizzoSito(),
  logo: `${indirizzoSito()}/assets/logo-iriense.png`,
  email: 'atleticairiense@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via Luigi Barbieri 182',
    postalCode: '27058',
    addressLocality: 'Voghera',
    addressRegion: 'PV',
    addressCountry: 'IT',
  },
};

export default async function Home() {
  // l'anteprima del video è la prima cosa grande che si vede: la scarichiamo subito
  preload('/assets/hero-poster.jpg', { as: 'image', fetchPriority: 'high' });
  const inEvidenza = await articoliRecenti(3);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEDA) }} />
      <section className="hero">
        <HeroVideo src="/assets/hero-iriense.mp4" poster="/assets/hero-poster.jpg" />
        <div className="hero__shade" />
        <div className="wrap hero__content">
          <div className="hero__kicker">Società di atletica leggera · Voghera</div>
          <h1>
            Corri. Salta.
            <br />
            Lancia.
          </h1>
          <div className="hero__row">
            <p>
              Atletica leggera a Voghera dal 1955. Dai primi passi dei più piccoli ai primati dei nostri campioni: una squadra
              bianco-azzurra, tre discipline, una sola passione.
            </p>
            <div className="hero__actions">
              <Link href="/corsi" className="btn btn--light">Iscriviti</Link>
              <Link href="/risultati" className="btn btn--ghost-light">I nostri risultati</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap stats">
          <div><b><Contatore da={1895} a={1955} /></b><span>dal</span></div>
          <div><b><Contatore a={150} dopo="+" /></b><span>atleti tesserati</span></div>
          <div><b>3–99</b><span>anni, tutte le età</span></div>
          <div><b><Contatore a={177} /></b><span>record sociali</span></div>
        </div>
      </section>

      <Nastro />

      <section style={{ padding: 'clamp(40px,6vw,70px) 0 clamp(20px,4vw,40px)' }}>
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(16px,4vw,40px)', alignItems: 'flex-start' }}>
          <div className="eyebrow" style={{ flex: '1 1 150px', paddingTop: 8 }}>Chi siamo</div>
          <div style={{ flex: '3 1 min(100%,760px)' }}>
            <TestoProgressivo
              className="progressivo--home"
              testo="Siamo una società storica dell'Oltrepò Pavese, nata nel 1955 al Campo Giovani. Cresciamo attorno a quattro valori: impegno, rispetto, condivisione e divertimento. Corse, salti e lanci, dai corsi di avviamento per bambini fino ai master che continuano a gareggiare a livello nazionale."
            />
            <Link href="/societa" className="link-line" style={{ marginTop: 26 }}>La società</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(30px,5vw,50px) 0 0' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(18px,3vw,28px)' }}>
          <h2 className="sr-only">In primo piano</h2>
          <article className="feature feature--split feature--split-inv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FOTO.corsi} srcSet={srcSetDi(FOTO.corsi)} sizes="(min-width: 800px) 760px, 100vw" alt="" loading="lazy" decoding="async" style={{ objectPosition: '45% 40%' }} />
            <div className="feature__body">
              <div className="eyebrow eyebrow--light">Corsi</div>
              <h3>Cresciamo correndo</h3>
              <p>
                I corsi per bambini e ragazzi ripartono ogni autunno al Campo Giovani, con gruppi divisi per età e tecnici qualificati.
                Da quest&apos;anno accogliamo anche i più piccoli, dai 3 anni.
              </p>
              <Link href="/corsi" className="btn btn--light">Scopri i corsi</Link>
            </div>
          </article>

          <article className="feature feature--split">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FOTO.appuntamenti} srcSet={srcSetDi(FOTO.appuntamenti)} sizes="(min-width: 800px) 760px, 100vw" alt="" loading="lazy" decoding="async" />
            <div className="feature__body">
              <div className="eyebrow eyebrow--light">Stagione 2026-2027</div>
              <h3>Iscrizioni aperte</h3>
              <p>
                Ci si iscrive <b>tutto l&apos;anno</b>, in ogni categoria: dagli Esordienti 4 agli Assoluti, più il corso per adulti al
                Campo Giovani. Cerca il tuo anno di nascita e trovi gruppo, tecnico e orari.
              </p>
              <Link href="/corsi/orari" className="btn btn--light">Gruppi e orari</Link>
            </div>
          </article>
        </div>
      </section>

      <section style={{ padding: 'clamp(64px,9vw,100px) 0 clamp(30px,5vw,50px)' }}>
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', borderBottom: '1px solid var(--line)', paddingBottom: 20 }}>
            <h2 className="title-xl">In evidenza</h2>
            <Link href="/risultati" className="link-line">Tutti i risultati</Link>
          </div>
          <div className="post-grid" style={{ marginTop: 32, gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,270px),1fr))' }}>
            {inEvidenza.map((a) => (
              <PostCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="banner" style={{ marginTop: 'clamp(30px,5vw,50px)' }}>
        <div className="banner__inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FOTO.galleria} srcSet={srcSetDi(FOTO.galleria)} sizes={MISURE.piena} alt="" loading="lazy" decoding="async" />
          <div className="banner__shade" />
          <div className="wrap banner__content">
            <h2>
              Sotto i<br />nostri colori
            </h2>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
              <p style={{ maxWidth: 440, margin: 0, fontSize: 17, color: 'rgba(255,255,255,.85)' }}>
                Podi, partenze, gruppi e volti di una stagione. Le immagini raccontano oltre cinquant&apos;anni al Campo Giovani.
              </p>
              <Link href="/gallery" className="btn btn--light">Apri la galleria</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
