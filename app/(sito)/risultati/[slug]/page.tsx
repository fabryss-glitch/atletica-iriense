import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import ArticoloView from '@/components/ArticoloView';
import PostCard from '@/components/PostCard';
import { articoloDaSlug, articoliRecenti } from '@/lib/contenuti';
import { normalizzaSlug } from '@/lib/supabase';
import { indirizzoSito, urlRisultati } from '@/lib/url';

// Le pagine si generano alla prima visita e si aggiornano ogni minuto:
// un articolo appena pubblicato dall'area riservata compare entro 60 secondi.
export const revalidate = 60;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await articoloDaSlug(slug);
  if (!a) return { title: 'Articolo non trovato' };
  return {
    title: a.title,
    description: a.excerpt ?? undefined,
    alternates: { canonical: `/risultati/${a.slug}` },
    openGraph: { title: a.title, description: a.excerpt ?? undefined, images: a.images?.[0] ? [a.images[0]] : undefined, type: 'article' },
  };
}

export default async function ArticoloPage({ params }: Props) {
  const { slug } = await params;
  const a = await articoloDaSlug(slug);
  if (!a) {
    // vecchi indirizzi con il trattino finale (22 articoli dell'archivio WordPress)
    const pulito = normalizzaSlug(slug);
    if (pulito && pulito !== slug) permanentRedirect(`/risultati/${pulito}`);
    notFound();
  }

  const altri = await articoliRecenti(3, a.slug);
  const sito = indirizzoSito();
  // dati strutturati per Google (articolo di notizie della società)
  const scheda = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title.slice(0, 110),
    description: a.excerpt ?? undefined,
    datePublished: a.date_iso ?? undefined,
    image: a.images?.length ? a.images.slice(0, 3) : [`${sito}/opengraph-image.jpg`],
    mainEntityOfPage: `${sito}/risultati/${a.slug}`,
    articleSection: a.category,
    author: { '@type': 'Organization', name: 'Atletica Iriense Voghera', url: sito },
    publisher: { '@type': 'Organization', name: 'Atletica Iriense Voghera', logo: { '@type': 'ImageObject', url: `${sito}/assets/logo-iriense.png` } },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(scheda).replace(/</g, '\\u003c') }} />
      <ArticoloView
        a={a}
        urlCondivisione={`${sito}/risultati/${a.slug}`}
        indietro={
          <nav aria-label="Percorso" className="art-hero__back">
            <ol className="briciole">
              <li>
                <Link href="/risultati">← Tutti i risultati</Link>
              </li>
              <li>
                <Link href={urlRisultati(a.category, '')}>{a.category}</Link>
              </li>
            </ol>
          </nav>
        }
      />

      <section style={{ padding: 'clamp(30px,5vw,60px) 0 clamp(60px,9vw,100px)' }}>
        <div className="wrap">
          <div className="label" style={{ borderTop: '1px solid var(--line)', paddingTop: 30, fontSize: 12 }}>Continua a leggere</div>
          <div className="post-grid" style={{ marginTop: 24, gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,270px),1fr))' }}>
            {altri.map((p) => (
              <PostCard key={p.slug} a={p} titolo={21} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
