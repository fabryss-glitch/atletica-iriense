// Sveglia quotidiana per Supabase.
// Sul piano gratuito il progetto va in pausa dopo 7 giorni senza richieste al database:
// il cron di Vercel (vercel.json) chiama questo indirizzo una volta al giorno e fa una
// lettura minima, così il database resta sempre attivo. Non scrive e non restituisce dati.
import { NextResponse } from 'next/server';
import { supabaseConfigurato, supabaseServer } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  // Se su Vercel c'è CRON_SECRET, Vercel lo manda nell'header e solo il cron può chiamarla.
  const segreto = process.env.CRON_SECRET;
  if (segreto && req.headers.get('authorization') !== `Bearer ${segreto}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!supabaseConfigurato) {
    return NextResponse.json({ ok: true, supabase: 'non configurato' });
  }
  const { error } = await supabaseServer().from('articoli').select('slug', { head: true, count: 'exact' }).limit(1);
  if (error) {
    return NextResponse.json({ ok: false, errore: error.message }, { status: 503 });
  }
  return NextResponse.json({ ok: true, quando: new Date().toISOString() });
}
