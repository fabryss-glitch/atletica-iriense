import type { MetadataRoute } from 'next';
import { slugPerSitemap } from '@/lib/contenuti';
import { indirizzoSito } from '@/lib/url';

// Rigenerata al massimo ogni ora: i nuovi articoli entrano da soli.
export const revalidate = 3600;

const PAGINE = ['', '/societa', '/corsi', '/corsi/orari', '/record', '/risultati', '/gallery', '/contatti', '/regolamento', '/privacy'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sito = indirizzoSito();
  const articoli = await slugPerSitemap();
  return [
    ...PAGINE.map((p) => ({ url: `${sito}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...articoli.map((a) => ({
      url: `${sito}/risultati/${a.slug}`,
      lastModified: a.date_iso ?? undefined,
      priority: 0.5,
    })),
  ];
}
