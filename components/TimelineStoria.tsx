'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type Tappa = {
  quando: string;
  titolo: string;
  testo: string;
  didascalia?: string;
  foto: { src: string; srcSet?: string; alt: string; colore?: boolean };
};

const ALTO = 96; // dove si ferma la timeline, sotto l'intestazione

/**
 * La storia come una timeline orizzontale: foto grande, anno gigante sopra il bordo della foto,
 * anteprima della tappa successiva e, sotto, la linea degli anni che si riempie.
 *
 * Su schermi grandi la timeline resta ferma mentre si scorre la pagina: ogni tratto di scorrimento
 * porta alla tappa successiva, e dopo l'ultima la pagina riprende normalmente.
 * Su telefono (o con la riduzione del movimento) si cambia tappa con frecce, anni o trascinando.
 * Tutte le tappe sono nell'HTML, anche quelle nascoste, per i motori di ricerca.
 */
export default function TimelineStoria({ tappe }: { tappe: Tappa[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [ferma, setFerma] = useState(false); // modalità "bloccata durante lo scorrimento"
  const [avanzamento, setAvanzamento] = useState(0); // 0..1, solo in modalità ferma
  const contenitore = useRef<HTMLDivElement>(null);
  const scheda = useRef<HTMLDivElement>(null);
  const tocco = useRef<number | null>(null);
  const ultima = tappe.length - 1;

  const cambia = useCallback((k: number) => {
    setI((prima) => {
      if (k !== prima) setDir(k > prima ? 1 : -1);
      return k;
    });
  }, []);

  // decide se bloccare la timeline: solo su schermi abbastanza larghi e alti, senza riduzione del movimento
  useEffect(() => {
    const q = window.matchMedia('(min-width: 800px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)');
    const aggiorna = () => setFerma(q.matches);
    aggiorna();
    q.addEventListener('change', aggiorna);
    return () => q.removeEventListener('change', aggiorna);
  }, []);

  // in modalità ferma è lo scorrimento a scegliere la tappa
  useEffect(() => {
    if (!ferma) return;
    let frame = 0;
    const leggi = () => {
      frame = 0;
      const c = contenitore.current;
      const s = scheda.current;
      if (!c || !s) return;
      const corsa = c.offsetHeight - s.offsetHeight;
      const p = Math.min(1, Math.max(0, (ALTO - c.getBoundingClientRect().top) / Math.max(1, corsa)));
      setAvanzamento(p);
      cambia(Math.min(ultima, Math.floor(p * tappe.length)));
    };
    const programma = () => {
      if (!frame) frame = requestAnimationFrame(leggi);
    };
    leggi();
    window.addEventListener('scroll', programma, { passive: true });
    window.addEventListener('resize', programma);
    return () => {
      window.removeEventListener('scroll', programma);
      window.removeEventListener('resize', programma);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ferma, cambia, ultima, tappe.length]);

  const vai = useCallback(
    (n: number) => {
      const k = Math.min(ultima, Math.max(0, n));
      const c = contenitore.current;
      const s = scheda.current;
      if (ferma && c && s) {
        // porta la pagina al punto di scorrimento che corrisponde alla tappa
        const corsa = c.offsetHeight - s.offsetHeight;
        const inizio = window.scrollY + c.getBoundingClientRect().top - ALTO;
        window.scrollTo({ top: inizio + ((k + 0.5) / tappe.length) * corsa, behavior: 'smooth' });
      } else {
        cambia(k);
      }
    },
    [ferma, ultima, tappe.length, cambia],
  );

  // la linea degli anni su telefono scorre per tenere visibile l'anno attivo
  const linea = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (ferma) return;
    // si sposta solo la linea, in orizzontale: scrollIntoView farebbe scorrere anche la pagina fino alla storia
    const ol = linea.current;
    const el = ol?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!ol || !el) return;
    const r = el.getBoundingClientRect();
    const o = ol.getBoundingClientRect();
    const sinistra = ol.scrollLeft + (r.left - o.left) - (o.width - r.width) / 2;
    ol.scrollTo({ left: Math.max(0, sinistra), behavior: 'smooth' });
  }, [i, ferma]);

  const prossima = tappe[i + 1];
  const n = tappe.length;
  // la linea si riempie: a passi su telefono, in modo continuo quando la timeline è ferma
  const quota = ferma ? avanzamento * (n - 1) : i;
  const riempimento = `${(1 / (2 * n) + (ultima ? Math.min(quota, ultima) / ultima : 0) * (1 - 1 / n)) * 100}%`;

  return (
    <div ref={contenitore} className={ferma ? 'tl-corsa' : undefined} style={ferma ? { height: `${n * 55 + 60}vh` } : undefined}>
      <div
        ref={scheda}
        className={`tl${ferma ? ' tl--ferma' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="La storia della società, tappa per tappa"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') vai(i + 1);
          if (e.key === 'ArrowLeft') vai(i - 1);
        }}
        onTouchStart={(e) => (tocco.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (tocco.current === null) return;
          const dx = e.changedTouches[0].clientX - tocco.current;
          if (Math.abs(dx) > 50) vai(i + (dx < 0 ? 1 : -1));
          tocco.current = null;
        }}
      >
        <div className="tl__scena" data-dir={dir}>
          {tappe.map((t, k) => (
            <article
              key={t.quando}
              className={`tl__tappa${k === i ? ' is-on' : ''}`}
              aria-hidden={k !== i}
              aria-roledescription="slide"
              aria-label={`${k + 1} di ${n}: ${t.quando}`}
            >
              <div className="tl__media">
                <div className={`tl__foto${t.foto.colore ? ' tl__foto--colore' : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.foto.src} srcSet={t.foto.srcSet} sizes="(min-width: 1000px) 560px, 100vw" alt={t.foto.alt} loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
                </div>
                <span className="tl__anno" aria-hidden="true">{t.quando}</span>
              </div>
              <div className="tl__testo">
                <h3>
                  <span className="sr-only">{t.quando}: </span>
                  {t.titolo}
                </h3>
                <p>{t.testo}</p>
                {t.didascalia && <p className="tl__didascalia">Foto d&apos;archivio: {t.didascalia}</p>}
              </div>
            </article>
          ))}

          {prossima && (
            <button key={`p-${i}`} type="button" className="tl__prossima" onClick={() => vai(i + 1)} aria-label={`Vai a ${prossima.quando}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={prossima.foto.src} alt="" loading="lazy" decoding="async" />
              <span>{prossima.quando}</span>
            </button>
          )}
        </div>

        <div className="tl__comandi">
          <ol ref={linea} className="tl__linea" style={{ ['--fatto' as string]: riempimento }}>
            {tappe.map((t, k) => (
              <li key={t.quando} className={k <= i ? 'is-passata' : undefined}>
                <button type="button" onClick={() => vai(k)} aria-current={k === i ? 'step' : undefined}>
                  <span className="tl__punto" aria-hidden="true" />
                  <span className="tl__etichetta">{t.quando}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="tl__frecce">
            <button type="button" onClick={() => vai(i - 1)} disabled={i === 0} aria-label="Tappa precedente">
              <svg viewBox="0 0 64 16" aria-hidden="true"><path d="M8 1 1 8l7 7M1 8h63" /></svg>
            </button>
            <span className="tl__conta mono" aria-live="polite">
              {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => vai(i + 1)} disabled={i === ultima} aria-label="Tappa successiva">
              <svg viewBox="0 0 64 16" aria-hidden="true"><path d="M56 1l7 7-7 7M63 8H0" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
