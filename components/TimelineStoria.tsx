'use client';

import { useEffect, useRef, useState } from 'react';

export type Tappa = {
  quando: string;
  titolo: string;
  testo: string;
  foto?: Array<{ src: string; srcSet?: string; alt: string; anno: string }>;
};

/**
 * La storia come una corsia di pista: scorrendo, la corsia si riempie di azzurro
 * e ogni anno "si accende" quando lo si raggiunge. Con riduzione del movimento è tutto acceso.
 */
export default function TimelineStoria({ tappe }: { tappe: Tappa[] }) {
  const lista = useRef<HTMLOListElement>(null);
  const [progresso, setProgresso] = useState(0);
  const [raggiunte, setRaggiunte] = useState(0);
  const [statica, setStatica] = useState(false);

  useEffect(() => {
    const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (ridotto.matches) {
      setStatica(true);
      return;
    }
    let frame = 0;
    const aggiorna = () => {
      frame = 0;
      const el = lista.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const linea = window.innerHeight * 0.6; // il "traguardo" è poco sotto metà schermo
      const p = Math.min(1, Math.max(0, (linea - r.top) / r.height));
      setProgresso(p);
      const voci = Array.from(el.querySelectorAll<HTMLElement>(':scope > li'));
      setRaggiunte(voci.filter((li) => li.getBoundingClientRect().top < linea).length);
    };
    const programma = () => {
      if (!frame) frame = requestAnimationFrame(aggiorna);
    };
    aggiorna();
    window.addEventListener('scroll', programma, { passive: true });
    window.addEventListener('resize', programma);
    return () => {
      window.removeEventListener('scroll', programma);
      window.removeEventListener('resize', programma);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={lista} className={`corsia${statica ? ' corsia--statica' : ''}`}>
      <span className="corsia__pista" aria-hidden="true">
        <span className="corsia__fatto" style={{ transform: `scaleY(${statica ? 1 : progresso})` }} />
      </span>
      {tappe.map((t, i) => (
        <li key={t.quando} className={statica || i < raggiunte ? 'is-on' : undefined}>
          <span className="corsia__anno">{t.quando}</span>
          <span className="corsia__segno" aria-hidden="true" />
          <div className="corsia__testo">
            <h3>{t.titolo}</h3>
            <p>{t.testo}</p>
            {t.foto && t.foto.length > 0 && (
              <div className="corsia__foto">
                {t.foto.map((f) => (
                  <figure key={f.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.src} srcSet={f.srcSet} sizes="(min-width: 900px) 220px, 45vw" alt={f.alt} loading="lazy" decoding="async" />
                    <figcaption>{f.anno}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
