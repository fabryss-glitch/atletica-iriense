import type { ReactNode } from 'react';
import { annoDi, type Articolo } from '@/lib/supabase';
import { aperturaUtile } from '@/lib/testo';
import { MISURE, srcSetDi } from '@/lib/foto';

type Props = {
  a: Articolo;
  /** Link o bottone "← Tutti i risultati" sopra il titolo. */
  indietro: ReactNode;
  /** Indirizzo completo dell'articolo, per i pulsanti di condivisione. */
  urlCondivisione?: string;
};

/**
 * Pagina articolo: copertina a tutta larghezza, colonna laterale e corpo.
 * La usa sia il sito pubblico sia l'anteprima dell'area riservata.
 */
export default function ArticoloView({ a, indietro, urlCondivisione }: Props) {
  const immagini = a.images ?? [];
  const cover = immagini[0];
  const seconda = immagini[1];
  const altre = immagini.slice(2);
  const apertura = aperturaUtile(a);

  return (
    <>
      <section className="art-hero">
        <div className="art-hero__inner">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} srcSet={srcSetDi(cover)} sizes={MISURE.piena} alt={a.caption || ''} fetchPriority="high" />
          ) : (
            <div className="art-hero__fallback" aria-hidden="true">
              <span>{annoDi(a)}</span>
            </div>
          )}
          <div className="art-hero__shade" />
          <div className="wrap art-hero__content">
            {indietro}
            <div className="art-hero__meta">
              <span>{a.category}</span>
              <span>{a.date_label}</span>
            </div>
            <h1>{a.title}</h1>
          </div>
        </div>
      </section>

      <section className="art-body">
        <div className="wrap split" style={{ gap: 'clamp(28px,5vw,70px)' }}>
          <aside>
            <div className="label">Scritto da</div>
            <div style={{ fontWeight: 700, fontSize: 17, marginTop: 8 }}>Atletica Iriense</div>
            {urlCondivisione && (
              <>
                <div style={{ height: 1, background: 'var(--line)', margin: '24px 0' }} />
                <div className="label">Condividi</div>
                <div className="share">
                  <a className="share--fb" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlCondivisione)}`} target="_blank" rel="noopener noreferrer" aria-label="Condividi su Facebook" title="Facebook">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" /></svg>
                  </a>
                  <a className="share--wa" href={`https://wa.me/?text=${encodeURIComponent(`${a.title} ${urlCondivisione}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Condividi su WhatsApp" title="WhatsApp">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41" /></svg>
                  </a>
                </div>
              </>
            )}
          </aside>

          <article>
            {apertura && <p className="art-lead">{apertura}</p>}
            {/* Il corpo è HTML scritto solo da utenti autenticati dell'area riservata. */}
            <div className="prose" dangerouslySetInnerHTML={{ __html: a.body ?? '' }} />

            {seconda && (
              <figure className="art-figure">
                <div className="photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={seconda} srcSet={srcSetDi(seconda)} sizes={MISURE.colonna} alt={a.caption2 || ''} loading="lazy" decoding="async" />
                </div>
                {(a.caption2 || a.caption) && <figcaption>{a.caption2 || a.caption}</figcaption>}
              </figure>
            )}

            {altre.length > 0 && (
              <div className="art-more">
                {altre.map((src) => (
                  <div className="photo" key={src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} srcSet={srcSetDi(src, 1200)} sizes={MISURE.card} alt="" loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
