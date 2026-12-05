'use client';

import { useEffect } from 'react';

/**
 * Su telefono i gruppi sono un accordion (<details>): se si arriva con un'ancora
 * (es. /corsi/orari#esordienti-4) si apre la voce giusta.
 */
export default function ApriDaAncora() {
  useEffect(() => {
    const apri = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const voce = document.getElementById(id)?.querySelector('details');
      if (voce) voce.open = true;
    };
    apri();
    window.addEventListener('hashchange', apri);
    return () => window.removeEventListener('hashchange', apri);
  }, []);
  return null;
}
