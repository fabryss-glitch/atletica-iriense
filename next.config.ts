import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Le immagini arrivano da Supabase Storage e dal vecchio blog WordPress:
  // usiamo <img> semplici, quindi nessuna configurazione di next/image.
  poweredByHeader: false,
  // Foto, video e documenti in public/ non hanno l'hash nel nome: cache di una settimana,
  // poi il browser li ricontrolla in background (di default Vercel non li tiene in cache).
  async headers() {
    const cache = [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }];
    return [
      { source: '/foto/:path*', headers: cache },
      { source: '/assets/:path*', headers: cache },
      { source: '/documenti/:path*', headers: cache },
    ];
  },
};

export default nextConfig;
