'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type Tappa = {
  quando: string;
  titolo: string;
  testo: string;
  foto: { src: string; srcSet?: string; alt: string; colore?: boolean };
};

/**
 * La storia come una timeline orizzontale: foto grande, anno gigante sopra il bordo della foto,
 * anteprima della tappa successiva e, sotto, la linea degli anni che si riempie.
 * Si cambia tappa con le frecce, toccando un anno, con i tasti ← → o trascinando col dito.
 * Tutte le tappe sono nell'HTML (anche quelle nascoste), per i motori di ricerca.
 */
export default function TimelineStoria({ tappe }: { tappe: Tappa[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const tocco = useRef<number | null>(null);
  const ultima = tappe.length - 1;

  const vai = useCallback(
    (n: number) => {
      const k = Math.min(ultima, Math.max(0, n));
      setI((prima) => {
        if (k !== prima) setDir(k > prima ? 1 : -1);
        return k;
      });
    },
    [ultima],
  );

  // la linea degli anni su telefono scorre per tenere visibile l'anno attivo
  const linea = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = linea.current?.querySelector<HTMLElement>('[aria-current="step"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [i]);

  const prossima = tappe[i + 1];

  return (
    <div
      className="tl"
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
            aria-label={`${k + 1} di ${tappe.length}: ${t.quando}`}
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
        <ol ref={linea} className="tl__linea" style={{ ['--fatto' as string]: `${(1 / (2 * tappe.length) + (ultima ? i / ultima : 0) * (1 - 1 / tappe.length)) * 100}%` }}>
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
            {String(i + 1).padStart(2, '0')} / {String(tappe.length).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => vai(i + 1)} disabled={i === ultima} aria-label="Tappa successiva">
            <svg viewBox="0 0 64 16" aria-hidden="true"><path d="M56 1l7 7-7 7M63 8H0" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
