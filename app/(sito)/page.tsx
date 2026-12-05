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
          <div><b>1955</b><span>dal</span></div>
          <div><b>150+</b><span>atleti tesserati</span></div>
          <div><b>3–99</b><span>anni, tutte le età</span></div>
          <div><b>5</b><span>gruppi per età</span></div>
        </div>
      </section>

      <section style={{ padding: 'clamp(40px,6vw,70px) 0 clamp(20px,4vw,40px)' }}>
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(16px,4vw,40px)', alignItems: 'flex-start' }}>
          <div className="eyebrow" style={{ flex: '1 1 150px', paddingTop: 8 }}>Chi siamo</div>
          <div style={{ flex: '3 1 min(100%,760px)' }}>
            <p style={{ margin: 0, fontWeight: 500, letterSpacing: '-.015em', lineHeight: 1.25, fontSize: 'clamp(26px,3.4vw,46px)', textWrap: 'pretty' }}>
              Siamo una società storica dell&apos;Oltrepò Pavese, nata nel 1955 al Campo Giovani. Cresciamo attorno a quattro valori:
              impegno, rispetto, condivisione e divertimento. Corse, salti e lanci — dai corsi di avviamento per bambini fino ai master
              che continuano a gareggiare a livello nazionale.
            </p>
            <Link href="/societa" className="link-line" style={{ marginTop: 26 }}>La società</Link>
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(30px,5vw,50px) 0 0' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(18px,3vw,28px)' }}>
          <h2 className="sr-only">In primo piano</h2>
          <article className="feature">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FOTO.corsi} srcSet={srcSetDi(FOTO.corsi)} sizes={MISURE.piena} alt="" loading="lazy" decoding="async" style={{ objectPosition: '50% 40%' }} />
            <div className="feature__shade" style={{ background: 'linear-gradient(100deg,rgba(20,22,26,.9) 0%,rgba(20,22,26,.72) 42%,rgba(20,22,26,.12) 78%)' }} />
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

          <article className="feature" style={{ justifyContent: 'flex-end' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FOTO.appuntamenti} srcSet={srcSetDi(FOTO.appuntamenti)} sizes={MISURE.piena} alt="" loading="lazy" decoding="async" style={{ objectPosition: '30% 45%' }} />
            <div className="feature__shade" style={{ background: 'linear-gradient(260deg,rgba(20,22,26,.94) 0%,rgba(20,22,26,.88) 50%,rgba(20,22,26,.55) 85%,rgba(20,22,26,.35) 100%)' }} />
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
