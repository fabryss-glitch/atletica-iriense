'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Un numero che "sale" fino al valore quando entra nello schermo (una volta sola).
 * Nell'HTML c'è già il valore finale; con la riduzione del movimento resta fermo.
 */
export default function Contatore({ a, da = 0, dopo = '', durata = 1600 }: { a: number; da?: number; dopo?: string; durata?: number }) {
  const rif = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(a);

  useEffect(() => {
    const el = rif.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // già visibile all'arrivo: niente salto
    setN(da);
    let frame = 0;
    const oss = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) return;
        oss.disconnect();
        const t0 = performance.now();
        const passo = (t: number) => {
          const p = Math.min(1, (t - t0) / durata);
          const e = 1 - Math.pow(1 - p, 4); // rallenta alla fine, come un arrivo
          setN(Math.round(da + (a - da) * e));
          if (p < 1) frame = requestAnimationFrame(passo);
        };
        frame = requestAnimationFrame(passo);
      },
      { threshold: 0.6 },
    );
    oss.observe(el);
    return () => {
      oss.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [a, da, durata]);

  return (
    <span ref={rif} className="contatore">
      {n}
      {dopo}
    </span>
  );
}
