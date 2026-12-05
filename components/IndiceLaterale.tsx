'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Indice della pagina, fisso a sinistra solo su schermi larghi (su telefono resta nel flusso
 * e non segue lo scorrimento). Una barretta azzurra scorre fino alla sezione che si sta leggendo.
 */
export default function IndiceLaterale({ voci }: { voci: Array<{ id: string; label: string }> }) {
  const [attiva, setAttiva] = useState(voci[0]?.id);
  const lista = useRef<HTMLOListElement>(null);
  const [barra, setBarra] = useState<{ y: number; h: number } | null>(null);

  useEffect(() => {
    const sezioni = voci.map((v) => document.getElementById(v.id)).filter((s): s is HTMLElement => Boolean(s));
    const oss = new IntersectionObserver(
      (voce) => {
        const visibili = voce.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibili[0]) setAttiva(visibili[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sezioni.forEach((s) => oss.observe(s));
    return () => oss.disconnect();
  }, [voci]);

  // la barretta segue la voce attiva, con una transizione morbida
  useLayoutEffect(() => {
    const a = lista.current?.querySelector<HTMLElement>(`a[href="#${attiva}"]`);
    if (a) setBarra({ y: a.offsetTop, h: a.offsetHeight });
  }, [attiva]);

  return (
    <nav className="indice" aria-label="In questa pagina">
      <ol ref={lista} style={barra ? { ['--y' as string]: `${barra.y}px`, ['--h' as string]: `${barra.h}px` } : undefined}>
        {voci.map((v) => (
          <li key={v.id}>
            <a href={`#${v.id}`} aria-current={attiva === v.id ? 'true' : undefined}>
              {v.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
