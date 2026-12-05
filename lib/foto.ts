// Foto in più misure, senza next/image (resterebbe a pagamento oltre la quota gratuita di Vercel).
// Unsplash e WordPress.com ridimensionano da soli con il parametro `w`: il browser
// sceglie la misura giusta da `srcSet` + `sizes` e su telefono scarica molto meno.
// Le foto di Supabase Storage restano come sono (il ridimensionamento lì è a pagamento).
// Usato sia dal server sia dal browser: deve restare in lib/.

const LARGHEZZE = [480, 800, 1200, 1600, 2000];

function ridimensionabile(url: URL): boolean {
  const h = url.hostname;
  return h === 'images.unsplash.com' || h.endsWith('.wordpress.com') || h.endsWith('.files.wordpress.com');
}

// Foto della società in public/foto: ognuna c'è a 1600px (nome.jpg) e a 800px (nome-800.jpg).
const LOCALE = /^\/foto\/[^/]+\.jpg$/;
const piccola = (src: string) => src.replace(/\.jpg$/, '-800.jpg');

/** La stessa foto alla larghezza indicata, se l'host lo permette; altrimenti l'originale. */
export function fotoA(src: string, larghezza: number): string {
  if (LOCALE.test(src)) return larghezza <= 800 ? piccola(src) : src;
  try {
    const url = new URL(src);
    if (!ridimensionabile(url)) return src;
    url.searchParams.set('w', String(larghezza));
    return url.toString();
  } catch {
    return src;
  }
}

/** Valore per `srcSet`, oppure undefined se la foto non si può ridimensionare. */
export function srcSetDi(src: string | undefined, max = 2000): string | undefined {
  if (!src) return undefined;
  if (LOCALE.test(src)) return `${piccola(src)} 800w, ${src} 1600w`;
  try {
    if (!ridimensionabile(new URL(src))) return undefined;
  } catch {
    return undefined;
  }
  return LARGHEZZE.filter((w) => w <= max)
    .map((w) => `${fotoA(src, w)} ${w}w`)
    .join(', ');
}

/** Valori `sizes` ricorrenti nel sito (contenitore massimo 1320px). */
export const MISURE = {
  piena: '100vw',
  colonna: '(min-width: 1320px) 860px, 100vw',
  card: '(min-width: 900px) 420px, 100vw',
  miniatura: '(min-width: 900px) 300px, 50vw',
} as const;
