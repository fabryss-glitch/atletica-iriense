'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/**
 * Icona dell'account nella testata dell'area riservata: apre un piccolo menu
 * con l'email con cui si è entrati, "Torna al sito" (su telefono), "Cambia password" ed "Esci".
 * Resta visibile in tutte le viste, editor compreso.
 */
export default function MenuAccount({ email, onCambiaPassword, onEsci }: { email: string; onCambiaPassword: () => void; onEsci: () => void }) {
  const [aperto, setAperto] = useState(false);
  const rif = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aperto) return;
    const fuori = (e: MouseEvent) => {
      if (!rif.current?.contains(e.target as Node)) setAperto(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAperto(false);
    };
    document.addEventListener('mousedown', fuori);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', fuori);
      document.removeEventListener('keydown', esc);
    };
  }, [aperto]);

  return (
    <div className="adm-account" ref={rif}>
      <button type="button" className="account" aria-label="Il tuo account" aria-expanded={aperto} aria-controls="menu-account" onClick={() => setAperto((v) => !v)}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="8.4" r="3.6" />
          <path d="M4.8 20c0-3.7 3.3-6.1 7.2-6.1s7.2 2.4 7.2 6.1" />
        </svg>
      </button>
      {aperto && (
        <div id="menu-account" className="adm-account__menu">
          <p className="adm-account__chi">
            Accesso come
            <b>{email}</b>
          </p>
          <Link href="/" className="adm-account__sito" onClick={() => setAperto(false)}>Torna al sito</Link>
          <button type="button" onClick={() => { setAperto(false); onCambiaPassword(); }}>Cambia password</button>
          <button type="button" className="adm-account__esci" onClick={() => { setAperto(false); onEsci(); }}>Esci</button>
        </div>
      )}
    </div>
  );
}
