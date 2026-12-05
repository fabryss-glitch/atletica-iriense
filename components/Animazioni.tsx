'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Effetti di pagina, ispirati ai siti di palestre e sport:
 * - i titoli grandi salgono da dietro una maschera quando entrano nello schermo;
 * - gli elementi con `data-anim` (es. le schede della squadra) entrano a ventaglio;
 * - le foto con la sfumatura blu (`.fb__img`) si muovono un po' più lente della pagina (parallasse).
 * Senza JavaScript o con la riduzione del movimento attiva, tutto resta fermo e visibile.
 */
export default function Animazioni() {
  const percorso = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const radice = document.documentElement;
    radice.classList.add('anim');

    const da = '.title-xl, .title-lg, .display, [data-anim]';
    const oss = new IntersectionObserver(
      (voci) => {
        for (const v of voci) {
          if (v.isIntersecting) {
            v.target.classList.add('is-in');
            oss.unobserve(v.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    document.querySelectorAll(da).forEach((el) => {
      // quello che è già sullo schermo all'arrivo si anima subito
      oss.observe(el);
    });

    let frame = 0;
    const parallasse = () => {
      frame = 0;
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>('.fb > .fb__img').forEach((img) => {
        const r = img.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        const p = (r.top + r.height / 2 - h / 2) / h; // da -1 a 1 circa
        img.style.setProperty('--py', `${(p * -6).toFixed(2)}%`);
      });
    };
    const programma = () => {
      if (!frame) frame = requestAnimationFrame(parallasse);
    };
    parallasse();
    window.addEventListener('scroll', programma, { passive: true });
    window.addEventListener('resize', programma);

    return () => {
      oss.disconnect();
      window.removeEventListener('scroll', programma);
      window.removeEventListener('resize', programma);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [percorso]);

  return null;
}
