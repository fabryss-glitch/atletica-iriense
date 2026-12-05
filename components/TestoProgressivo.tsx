'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Una frase grande che si "accende" parola per parola mentre la si scorre.
 * Il testo completo è sempre nell'HTML; con la riduzione del movimento è tutto acceso.
 */
export default function TestoProgressivo({ testo, className }: { testo: string; className?: string }) {
  const rif = useRef<HTMLParagraphElement>(null);
  const parole = testo.split(/\s+/);
  const [accese, setAccese] = useState(parole.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const aggiorna = () => {
      frame = 0;
      const el = rif.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      // si accende tra quando la frase entra dal basso e quando arriva a un terzo dello schermo
      const p = Math.min(1, Math.max(0, (h * 0.9 - r.top) / (h * 0.9 - h * 0.3 + r.height * 0.5)));
      setAccese(Math.round(p * parole.length));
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
  }, [parole.length]);

  return (
    <p ref={rif} className={`progressivo ${className ?? ''}`}>
      {parole.map((p, k) => (
        <span key={k} className={k < accese ? 'is-acceso' : undefined}>
          {p}{' '}
        </span>
      ))}
    </p>
  );
}
