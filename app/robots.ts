import type { MetadataRoute } from 'next';
import { indirizzoSito } from '@/lib/url';

export default function robots(): MetadataRoute.Robots {
  const sito = indirizzoSito();
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin' },
    sitemap: `${sito}/sitemap.xml`,
  };
}
