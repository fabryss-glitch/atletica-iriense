# Atletica Iriense Voghera — contesto per Claude Code

Sito della società di atletica leggera Atletica Iriense Voghera (dal 1955, Campo Giovani,
Via Luigi Barbieri 182, Voghera). Sostituisce il vecchio blog iriense.wordpress.com.
Lo sviluppa Fab (fabryss-glitch) per la società, in vibe coding, a costo zero.
Lingua del progetto: italiano (testi, commenti, nomi di funzioni e variabili).

## Stack
- Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.9
- Supabase: database, Auth (solo la segreteria), Storage (bucket `articoli-foto`)
- Hosting: Vercel, deploy automatico a ogni push su `main`
- Font ospitati in locale con `@fontsource` (niente Google Fonts, scelta voluta per la privacy)
- Niente Tailwind: un unico foglio `app/globals.css` con classi semantiche

## Origine del design
Il design viene da Claude Design (file `.dc.html`, non presenti nel repo). Le pagine sono una
traduzione fedele di quel design: prima di cambiare l'aspetto, chiedere a Fab.
Palette: inchiostro `#14161A`, carta `#F5F3EF`, blu `#3F7CC4`, blu chiaro `#8FB6E4`.
Font: Onest (testi e titoli, maiuscoli e molto pesanti), Space Mono (tempi, numeri, anni).
Le sei corsie verticali di sfondo del design originale sono state tolte su richiesta della società (novembre 2026).

## Struttura
- `app/(sito)/` pagine pubbliche: home, societa, corsi, corsi/orari, record, risultati, risultati/[slug], gallery, contatti, regolamento, privacy
- `app/admin/` + `components/admin/` area riservata (porting del pannello "Blog CMS" di Claude Design)
- `app/azioni.ts` server actions: modulo contatti (tabella `messaggi`, più avviso email via Resend se c'è
  `RESEND_API_KEY`) e newsletter (tabella `newsletter`); in `/admin` → Messaggi si leggono entrambi
- `lib/supabase.ts` client, tipi, `slugify`, `normalizzaSlug`, `CATEGORIE`
- `lib/contenuti.ts` letture lato server per le pagine pubbliche
- `lib/corsi.ts` gruppi, tecnici e orari della stagione (pagina `/corsi/orari`); `lib/link.ts` modulo iscrizione, PDF regolamento, Facebook
- `lib/record.ts` record sociali (da `data/record.json`), titoli e statistiche per `/record`; la ricerca è in `components/RecordEsplora.tsx`
- `lib/admin.ts` operazioni dell'area riservata (solo browser)
- `data/articoli.json` 648 articoli dall'export WordPress (2005 – 30 novembre 2026); `data/record.json` record sociali
- `public/foto/` foto della società (dalla selezione `gallery-atletica`, solo atleti maggiorenni o ragazzi grandi), ognuna a 1600px e a 800px (`-800.jpg`), gestite da `lib/foto.ts`
- `app/api/sveglia` + `vercel.json`: cron giornaliero (6:00 UTC) che fa una lettura su Supabase, perché sul piano gratuito
  il progetto va in pausa dopo 7 giorni senza richieste (è successo a dicembre 2026). Con `CRON_SECRET` su Vercel solo il cron può chiamarla.
- `supabase/schema.sql` tabelle, policy RLS, bucket
- `scripts/import-articoli.mjs` import massivo da terminale (`--dry-run` funziona senza chiavi)

## Regole da rispettare
- Senza variabili Supabase il sito deve funzionare lo stesso, leggendo `data/articoli.json` in sola lettura.
- `data/articoli.json` non deve mai finire nel codice inviato al browser: si importa solo in `lib/contenuti.ts`.
- Funzioni usate sia dal server sia dal browser vanno in `lib/`, non in file con `'use client'`
  (è già successo con `urlRisultati`, ora in `lib/url.ts`).
- Gli slug esistenti non si accorciano: `normalizzaSlug` per quelli dati, `slugify` (70 caratteri) solo per quelli
  generati dal titolo. Due articoli hanno lo stesso titolo (dicembre 2023 e 2024).
- Le sei categorie sono fisse anche nel database: Assoluti, Amatori, Giovanile, Gare organizzate, Comunicazioni, Altre gare.
- Il corpo degli articoli è HTML scritto solo da utenti autenticati; incollando testo nell'editor si tiene solo il testo semplice.
- La `service_role key` non va mai in variabili `NEXT_PUBLIC_`, nel codice o su GitHub.
- Accessibilità: a dicembre 2026 axe-core dava 0 violazioni WCAG 2.2 AA su tutte le pagine. Testi grigi almeno
  `rgba(20,22,26,.66)` su carta, `--blue` #2b66ad per i testi, link nel testo sottolineati, nessun salto di livello nei titoli
  (dove serve un h2 solo per i lettori di schermo si usa `sr-only`).
- Prestazioni: video in `public/assets` compressi (home 1,4 MB, con `hero-poster.jpg` precaricato); foto, video e documenti
  in cache una settimana (`next.config.ts`). Ogni pagina ha `alternates.canonical`; l'immagine di condivisione è `app/opengraph-image.jpg`.
- Animazioni: `components/Animazioni.tsx` (titoli che salgono, `data-anim` a ventaglio, parallasse su `.fb__img`), `Contatore`, `Nastro`, `TestoProgressivo`, `TimelineStoria`. Tutte rispettano `prefers-reduced-motion` e senza JS il contenuto resta visibile.
- Foto con sfumatura blu: classe `.fb` con `<img className="fb__img">` dentro (al posto dei riquadri blu pieni).
- Design: per pagine nuove seguire la skill `frontend-design` (numerazioni solo per vere sequenze, una sola cosa forte per pagina).
- Attenzione: scrivendo `\u0300-\u036f` in un file, alcuni strumenti lo convertono in caratteri reali invisibili. Controllare dopo.

## Variabili d'ambiente
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL` (Vercel).
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` solo per lo script di import, in locale.
`RESEND_API_KEY` (facoltativa, solo server, su Vercel) per l'avviso email dei messaggi; `AVVISI_EMAIL`, `AVVISI_MITTENTE` facoltative.

## Comandi
```bash
npm install
npm run dev                # http://localhost:3000
npm run build              # verifica prima di ogni push
node scripts/import-articoli.mjs data/articoli.json --dry-run
```

## Stato al 1 novembre 2026
- Repo su GitHub (account personale di Fab, scelta concordata con la società). Supabase creato, primo deploy Vercel in corso.
- Mai provati con un Supabase reale: login, salvataggio articoli, upload foto, import da `/admin`, modulo contatti.
  Sono il primo collaudo da fare.

## Da fare
- Far verificare `/privacy` alla società e aggiungere i dati fiscali del titolare.
- Copiare su Supabase le foto degli articoli importati, ora ancora su iriense.wordpress.com (non cancellare il vecchio blog).
- Newsletter: si raccolgono le email, manca un servizio di invio (es. Brevo o Resend).
- Avviso email dei messaggi: codice pronto, manca l'account Resend e `RESEND_API_KEY` su Vercel (vedi README).
