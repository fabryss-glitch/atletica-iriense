'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * A ogni cambio di pagina si riparte dall'alto (Next.js porta in vista solo la parte che cambia,
 * e con l'intestazione fissa la pagina nuova poteva restare a metà).
 * Eccezioni: i link a una sezione (#ancora) e il tasto Indietro/Avanti, che riporta dove si era.
 */
export default function InAltoACambioPagina() {
  const percorso = usePathname();
  const daCronologia = useRef(false);
  const primo = useRef(true);

  useEffect(() => {
    const segna = () => (daCronologia.current = true);
    window.addEventListener('popstate', segna);
    return () => window.removeEventListener('popstate', segna);
  }, []);

  useLayoutEffect(() => {
    if (primo.current) {
      primo.current = false;
      return;
    }
    if (daCronologia.current) {
      daCronologia.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [percorso]);

  return null;
}
