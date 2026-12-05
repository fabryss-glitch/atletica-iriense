import type { Metadata } from 'next';
import { MODULO_ISCRIZIONE, REGOLAMENTO_PDF } from '@/lib/link';

export const metadata: Metadata = {
  alternates: { canonical: '/regolamento' },
  title: 'Regolamento',
  description:
    'Regolamento dell’A.S.D. Atletica Iriense: tesseramento, certificati medici, tariffe del Campo Giovani, rimborsi, divisa e convenzioni.',
};

// Testo dal documento "Regolamento IRIENSE 2027" (Voghera, 30/10/2026).
// Quando la società lo aggiorna: sostituire il PDF in public/documenti e i testi qui sotto.

const TARIFFE = [
  {
    chi: 'Atleti agonisti tesserati FIDAL ed Enti di Promozione Sportiva (UISP e CSI) per l’Atletica Iriense',
    cosa: 'Utilizzo campo e guida tecnica · possibile pagare in due rate da € 140',
    quota: '€ 280/anno',
  },
  { chi: 'Atleti tesserati Enti di Promozione Sportiva (UISP e CSI)', cosa: 'Solo utilizzo campo, senza guida tecnica', quota: '€ 100/anno' },
  { chi: 'Atleti non tesserati FIDAL / frequentatori', cosa: 'Solo utilizzo campo', quota: '€ 150/anno' },
  {
    chi: 'Atleti agonisti tesserati FIDAL ed Enti di Promozione Sportiva (UISP e CSI) per altra società',
    cosa: 'Utilizzo campo',
    quota: '€ 450/anno',
  },
];

const CONVENZIONI = [
  { nome: 'Polidiagnostica Iriense', dove: 'Via Barenghi 28, Voghera', cosa: 'Diagnostica strumentale radiologica' },
  { nome: 'Dott. Piermaria Trussi', dove: 'Via S. Ambrogio 35, Voghera', cosa: 'Diagnostica ecografica' },
  { nome: 'Rossana Ziliani', dove: 'Voghera', cosa: 'Osteopata' },
  { nome: 'Riability Point', dove: 'Voghera', cosa: 'Centro di riabilitazione' },
  { nome: 'Capital Sport', dove: 'Voghera', cosa: 'Scarpe chiodate' },
];

const INDICE = [
  { id: 'tesseramento', label: 'Tesseramento' },
  { id: 'tariffe', label: 'Tariffe' },
  { id: 'rimborsi', label: 'Rimborsi' },
  { id: 'norme', label: 'Divisa e gare' },
  { id: 'convenzioni', label: 'Convenzioni' },
];

function Blocco({ id, n, titolo, children }: { id: string; n: string; titolo: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ padding: 'clamp(28px,4vw,44px) 0', scrollMarginTop: 90 }}>
      <div className="wrap split" style={{ borderTop: '1px solid var(--line)', paddingTop: 30 }}>
        <div className="split__side" style={{ flexBasis: 200 }}>
          <div className="label">{n}</div>
        </div>
        <div className="split__main" style={{ flexBasis: 'min(100%,760px)' }}>
          <h2 className="title-lg">{titolo}</h2>
          <div className="prose" style={{ marginTop: 20 }}>{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function RegolamentoPage() {
  return (
    <main>
      <section style={{ padding: 'clamp(56px,8vw,90px) 0 clamp(16px,3vw,28px)' }}>
        <div className="wrap split">
          <div className="split__side" style={{ flexBasis: 200 }}>
            <div className="eyebrow">Regolamento 2027</div>
          </div>
          <div className="split__main" style={{ flexBasis: 'min(100%,760px)' }}>
            <h1 style={{ margin: 0, fontWeight: 800, letterSpacing: '-.035em', lineHeight: 0.9, textTransform: 'uppercase', fontSize: 'clamp(36px,6vw,84px)' }}>
              Regolamento
            </h1>
            <p style={{ margin: '24px 0 0', fontSize: 18, lineHeight: 1.7, color: 'var(--muted)' }}>
              L&apos;A.S.D. Atletica Iriense, affiliata alla FIDAL con codice PV245, disciplina con questo regolamento i rapporti tra
              l&apos;associazione e i propri associati, nel rispetto dello Statuto sociale e delle norme federali. Con il tesseramento
              ogni atleta si impegna a osservarlo. L&apos;interpretazione delle norme spetta al Consiglio Direttivo.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
              <a href={MODULO_ISCRIZIONE} target="_blank" rel="noopener noreferrer" className="btn btn--dark btn--sm">
                Compila il modulo di iscrizione
              </a>
              <a href={REGOLAMENTO_PDF} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
                Scarica il PDF
              </a>
            </div>
            <nav aria-label="Sezioni del regolamento" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 30 }}>
              {INDICE.map((v) => (
                <a key={v.id} href={`#${v.id}`} className="chip">
                  {v.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <Blocco id="tesseramento" n="01 / Tesseramento" titolo="Come ci si iscrive">
        <p>
          Chi vuole associarsi, tesserarsi o rinnovare il tesseramento versa all&apos;iscrizione la quota sociale annuale, stabilita
          ogni anno dal Consiglio Direttivo. Il socio può usufruire dei servizi dell&apos;associazione: frequenza al Campo Giovani,
          guida tecnica per gli allenamenti, iscrizioni alle manifestazioni agonistiche, convenzioni con negozi e attività.
        </p>
        <ul>
          <li>
            compilare la <a href={MODULO_ISCRIZIONE} target="_blank" rel="noopener noreferrer">domanda di ammissione</a>;
          </li>
          <li>
            versare la quota sociale: <b>€ 30 per il 2026</b>. Per gli atleti è compresa nelle quote annuali di frequenza, come la quota
            di € 20 per il tesseramento federale.
          </li>
        </ul>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 14, margin: '6px 0 22px' }}>
          <div className="table-card" style={{ padding: '20px 22px' }}>
            <div className="label" style={{ color: 'var(--blue)' }}>Attività agonistica · da 12 anni</div>
            <ul style={{ margin: '12px 0 0' }}>
              <li>certificato medico sportivo agonistico per l&apos;atletica leggera, in originale;</li>
              <li>modulo d&apos;iscrizione compilato con i dati dell&apos;atleta;</li>
              <li>copia del bonifico della quota di iscrizione.</li>
            </ul>
          </div>
          <div className="table-card" style={{ padding: '20px 22px' }}>
            <div className="label" style={{ color: 'var(--blue)' }}>Attività non agonistica · 6–11 anni</div>
            <ul style={{ margin: '12px 0 0' }}>
              <li>certificato medico sportivo non agonistico per l&apos;atletica leggera, in originale;</li>
              <li>modulo d&apos;iscrizione compilato con i dati dell&apos;atleta;</li>
              <li>copia del bonifico della quota, compresa nelle quote di frequenza dei corsi.</li>
            </ul>
          </div>
        </div>
        <p>
          La copia del bonifico si può inviare anche al WhatsApp del tecnico di riferimento o a{' '}
          <a href="mailto:atleticairiense@gmail.com">atleticairiense@gmail.com</a>. I certificati medici valgono un anno dalla data di
          emissione: chi ne è sprovvisto, anche temporaneamente, non può svolgere attività con l&apos;associazione.
        </p>
      </Blocco>

      <Blocco id="tariffe" n="02 / Tariffe" titolo="Quote del Campo Giovani">
        <div className="table-card" style={{ marginBottom: 22 }}>
          {TARIFFE.map((t) => (
            <div key={t.quota + t.chi} className="table-card__row" style={{ alignItems: 'baseline' }}>
              <span style={{ flex: '1 1 300px', minWidth: 0 }}>
                <span style={{ display: 'block', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4 }}>{t.chi}</span>
                <span style={{ display: 'block', fontSize: 15, color: 'rgba(20,22,26,.6)', marginTop: 4 }}>{t.cosa}</span>
              </span>
              <span className="mono" style={{ flex: '0 0 auto', marginLeft: 'auto', fontWeight: 700, fontSize: 18, color: 'var(--blue)' }}>
                {t.quota}
              </span>
            </div>
          ))}
        </div>
        <p>
          <b>Coordinate bancarie</b>: BPER Voghera, IBAN <span className="mono" style={{ whiteSpace: 'nowrap' }}>IT 87 A 05387 56401 0000 4743 0789</span>,
          intestato ad A.S.D. Atletica Iriense. Nella causale indicare <b>nome, cognome e anno di nascita</b> dell&apos;iscritto.
        </p>
        <p>Il pagamento va effettuato entro 30 giorni dal primo utilizzo del campo.</p>
      </Blocco>

      <Blocco id="rimborsi" n="03 / Rimborsi" titolo="Rimborsi spese per trasferte">
        <p>
          L&apos;associazione valuta eventuali rimborsi per la partecipazione a gare di importanza nazionale o internazionale, in base
          alle richieste e alle risorse disponibili.
        </p>
        <p>
          Gli atleti tesserati FIDAL per l&apos;Atletica Iriense possono chiedere il rimborso del viaggio se la trasferta rientra nel
          calendario gare deciso dalla direzione tecnica. In caso contrario, iscrizione e viaggio non sono rimborsati.
        </p>
      </Blocco>

      <Blocco id="norme" n="04 / Norme" titolo="Divisa, gare e collaborazione">
        <p>
          <b>Divisa sociale.</b> Ogni atleta indossa la divisa sociale prima, durante e dopo tutte le competizioni e nelle premiazioni,
          individuali e di società.
        </p>
        <p>
          <b>Partecipazione a gare.</b> Le iscrizioni alle gare agonistiche le effettua la segreteria, sentito il parere dei tecnici e
          secondo la programmazione delle riunioni tecniche.
        </p>
        <p>
          <b>Collaborazioni.</b> Nell&apos;organizzazione di gare e manifestazioni la collaborazione di atleti, tecnici e dirigenti è
          obbligatoria, quella di tutti i soci è gradita. Proposte di soggetti esterni (progetti, iniziative sportive, promozionali o
          altro) vanno sottoposte al Consiglio Direttivo.
        </p>
        <p>
          <b>Ruoli e responsabilità.</b> Dirigenti, tecnici e atleti si attengono ai principi dello Statuto e del Regolamento. Il
          regolamento può essere modificato o integrato quando serve a un migliore funzionamento dell&apos;associazione.
        </p>
      </Blocco>

      <Blocco id="convenzioni" n="05 / Convenzioni" titolo="Convenzioni per soci e atleti">
        <p>Con prenotazione agevolata tramite l&apos;associazione.</p>
        <div className="table-card">
          {CONVENZIONI.map((c) => (
            <div key={c.nome} className="table-card__row" style={{ alignItems: 'baseline' }}>
              <span style={{ flex: '1 1 220px', minWidth: 0, fontWeight: 700, color: 'var(--ink)' }}>{c.nome}</span>
              <span style={{ flex: '1 1 200px', minWidth: 0, fontSize: 15 }}>{c.cosa}</span>
              <span className="mono" style={{ flex: '0 0 auto', marginLeft: 'auto', fontSize: 12, color: 'rgba(20,22,26,.66)' }}>{c.dove}</span>
            </div>
          ))}
        </div>
      </Blocco>

      <section style={{ padding: 'clamp(20px,4vw,40px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(20,22,26,.66)' }}>
            A.S.D. Atletica Iriense · Campo Giovani, Via Barbieri 182, 27058 Voghera (PV) · C.F. 95000870188 · P.IVA 01300700182 ·
            Regolamento del 30/10/2026. Per chiarimenti: <a href="mailto:atleticairiense@gmail.com">atleticairiense@gmail.com</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
