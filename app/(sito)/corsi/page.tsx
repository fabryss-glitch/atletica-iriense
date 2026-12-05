import type { Metadata } from 'next';
import Link from 'next/link';
import { MISURE, srcSetDi } from '@/lib/foto';
import { MODULO_ISCRIZIONE } from '@/lib/link';
import { GRUPPI } from '@/lib/corsi';

export const metadata: Metadata = {
  alternates: { canonical: '/corsi' },
  title: 'Corsi per bambini e ragazzi',
  description: 'Corsi di atletica leggera al Campo Giovani di Voghera dai 3 anni alle scuole superiori. Iscrizioni aperte tutto l’anno.',
};

// Le tre fasce dei corsi giovanili; i gruppi con orari e tecnici arrivano da lib/corsi.ts.
const FASCE = [
  {
    name: 'Primi passi',
    age: 'Dai 3 ai 5 anni',
    nuovo: true,
    img: '/foto/corsie-della-pista.jpg',
    alt: 'La pista del Campo Giovani',
    testi: [
      'Il primo incontro con lo sport, pensato per i più piccoli. Si corre, si salta e si lancia giocando, tra percorsi, cerchi e palloni morbidi: così si allenano equilibrio, coordinazione e fiducia in sé stessi.',
      'Basta un paio di scarpe da ginnastica e la voglia di muoversi. Non serve nessuna esperienza, e i genitori possono assistere a bordo pista.',
    ],
    cosa: ['Giochi di movimento ed equilibrio', 'Prime corse e prime partenze', 'Saltelli, percorsi e piccoli lanci'],
    gruppi: ['Esordienti 4'],
  },
  {
    name: 'Baby atletica',
    age: 'Dai 6 agli 11 anni',
    nuovo: false,
    img: '/foto/spinta-sul-blocco.jpg',
    alt: 'Un ragazzo parte dai blocchi',
    testi: [
      "È l'età in cui si scopre tutta l'atletica: si prova la velocità e la resistenza, il salto in alto e in lungo, il lancio del vortex. Sempre sotto forma di gioco, con gruppi divisi per anno di nascita.",
      'Arrivano anche le prime gare di categoria, i cross invernali e il Club del Miglio: occasioni per mettersi alla prova insieme ai compagni, senza l’ansia del risultato.',
    ],
    cosa: ['Corsa veloce e di resistenza', 'Salto in alto, in lungo e ostacoli bassi', 'Lancio del vortex e del peso leggero', 'Prime gare, cross e Club del Miglio'],
    gruppi: ['Esordienti 6', 'Esordienti 8', 'Esordienti 10'],
  },
  {
    name: 'Ragazzi e cadetti',
    age: 'Dai 12 anni in su',
    nuovo: false,
    img: '/foto/sprint-lanciato-femminile.jpg',
    alt: "Un'atleta in piena corsa",
    testi: [
      'Per chi vuole crescere davvero. Gli allenamenti diventano più specifici e si comincia a scegliere la propria specialità, seguiti dai tecnici più volte a settimana.',
      'Si gareggia nei campionati provinciali e regionali FIDAL e, per chi ci arriva, ai campionati italiani di categoria. Da qui si passa al settore assoluto.',
    ],
    cosa: ['Velocità, ostacoli e staffette', 'Mezzofondo e corsa campestre', 'Salti e lanci con la tecnica giusta', 'Gare provinciali, regionali e nazionali'],
    gruppi: ['Ragazzi', 'Cadetti'],
  },
];

const INFO = [
  { k: 'Dove', v: 'Campo Giovani — Via Barbieri 182, Voghera' },
  { k: 'Stagione', v: '2026-2027, da settembre a giugno' },
  { k: 'Età', v: 'Dai nati nel 2023 agli adulti, gruppi per anno di nascita' },
  { k: 'Info e iscrizioni', v: 'atleticairiense@gmail.com' },
];

export default function CorsiPage() {
  return (
    <main>
      <section className="page-head" style={{ paddingBottom: 'clamp(24px,4vw,40px)' }}>
        <div className="wrap">
          <div className="eyebrow">Corsi · Campo Giovani</div>
          <h1 className="display" style={{ fontSize: 'clamp(52px,10vw,150px)' }}>
            Cresciamo
            <br />
            correndo
          </h1>
          <p className="lead" style={{ maxWidth: 640, fontSize: 19 }}>
            Ogni autunno riaccendiamo la passione per l&apos;atletica tra i più giovani. I corsi per bambini e ragazzi accompagnano i nostri
            piccoli atleti alla scoperta dello sport, del movimento e dei valori che ci guidano: impegno, rispetto, condivisione e
            divertimento. Le iscrizioni sono aperte tutto l&apos;anno.
          </p>
        </div>
      </section>

      <section style={{ padding: 'clamp(4px,1vw,12px) 0 clamp(24px,4vw,44px)' }}>
        <div className="wrap corsi-lista">
          <h2 className="sr-only">Corsi per fascia d&apos;età</h2>
          {FASCE.map((f) => (
            <article key={f.name} className="corso">
              <div className="corso__foto" data-anim>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.img} srcSet={srcSetDi(f.img, 1200)} sizes="(min-width: 900px) 560px, 100vw" alt={f.alt} loading="lazy" decoding="async" />
                <span className="corso__eta">{f.age}</span>
              </div>
              <div className="corso__testo">
                {f.nuovo && <span className="corso__nuovo">Novità di quest&apos;anno</span>}
                <h3>{f.name}</h3>
                {f.testi.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
                <ul className="corso__cosa">
                  {f.cosa.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="corso__gruppi">
                  {GRUPPI.filter((g) => f.gruppi.includes(g.cat)).map((g) => (
                    <Link key={g.cat} href={`/corsi/orari#${g.cat.toLowerCase().replace(/\s+/g, '-')}`} className="corso__gruppo">
                      <span className="corso__gruppo-nome">{g.cat}</span>
                      <span className="corso__gruppo-dati">Nati nel {g.anni} · {g.quando}</span>
                      <span className="corso__gruppo-dati">con {g.tecnico}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ padding: 'clamp(8px,2vw,20px) 0 clamp(24px,4vw,44px)' }}>
        <div className="wrap">
          <Link href="/corsi/orari" className="fascia fascia--dark gruppi-link">
            <div className="fascia__body">
              <span className="fascia__age">Stagione 2026-2027</span>
              <h3>Gruppi e orari</h3>
              <p>Dagli Esordienti 4 agli Assoluti, più il corso per adulti: trova il tuo gruppo dall&apos;anno di nascita, con tecnico, giorni e orari.</p>
              <span className="btn btn--light" style={{ alignSelf: 'flex-start' }}>Vedi gruppi e orari →</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="dark" style={{ padding: 'clamp(40px,6vw,64px) 0', margin: 'clamp(20px,3vw,32px) 0' }}>
        <div className="wrap">
          <div className="eyebrow eyebrow--light" style={{ color: '#fff' }}>In breve</div>
          <div className="info-grid">
            {INFO.map((i) => (
              <div key={i.k}>
                <div className="k">{i.k}</div>
                <div className="v">{i.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: 'clamp(20px,4vw,40px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <div className="cta-band">
            <div style={{ flex: '1 1 340px' }}>
              <div style={{ fontWeight: 800, letterSpacing: '-.025em', textTransform: 'uppercase', fontSize: 'clamp(26px,3.6vw,42px)', lineHeight: 1 }}>
                Iscriviti ora
              </div>
              <div style={{ fontSize: 15, color: 'rgba(255,255,255,.7)', marginTop: 12 }}>
                Campo Giovani · Via Luigi Barbieri 182, Voghera · atleticairiense@gmail.com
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
