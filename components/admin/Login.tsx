'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errore, setErrore] = useState('');
  const [inCorso, setInCorso] = useState(false);
  const [dimenticata, setDimenticata] = useState(false);
  const [inviata, setInviata] = useState(false);

  async function entra(e: React.FormEvent) {
    e.preventDefault();
    setErrore('');
    if (!/.+@.+\..+/.test(email.trim())) {
      setErrore('Inserisci un indirizzo email valido.');
      return;
    }
    setInCorso(true);
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: email.trim(), password });
    setInCorso(false);
    if (error) setErrore(error.message.includes('Invalid') ? 'Email o password non corretti.' : `Accesso non riuscito: ${error.message}`);
  }

  async function recupera(e: React.FormEvent) {
    e.preventDefault();
    setErrore('');
    if (!/.+@.+\..+/.test(email.trim())) {
      setErrore('Inserisci un indirizzo email valido.');
      return;
    }
    setInCorso(true);
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/admin` });
    setInCorso(false);
    if (error) setErrore(`Invio non riuscito: ${error.message}`);
    else setInviata(true);
  }

  if (dimenticata) {
    return (
      <section className="adm-section" style={{ paddingTop: 'clamp(50px,8vw,90px)' }}>
        <div style={{ maxWidth: 460, margin: '0 auto', padding: '0 var(--gutter)' }}>
          <form className="panel" onSubmit={recupera} style={{ borderRadius: 8, padding: 'clamp(26px,5vw,38px)' }}>
            <div className="adm-kicker">Area riservata</div>
            <h1 className="adm-title" style={{ fontSize: 32, lineHeight: 1, marginTop: 14 }}>Password dimenticata</h1>
            {inviata ? (
              <p role="status" style={{ margin: '14px 0 0', fontSize: 15, color: 'rgba(20,22,26,.75)' }}>
                Se <b>{email.trim()}</b> è un account dell&apos;area riservata, riceverai un&apos;email con un link per scegliere una nuova password.
                Controlla anche la cartella spam.
              </p>
            ) : (
              <>
                <p style={{ margin: '14px 0 0', fontSize: 15, color: 'rgba(20,22,26,.66)' }}>
                  Scrivi l&apos;email con cui accedi: ti mandiamo un link per scegliere una nuova password.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
                  <label className="field">
                    <span>Email</span>
                    <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
                  </label>
                  <button type="submit" className="btn btn--dark" disabled={inCorso}>{inCorso ? 'Invio…' : 'Mandami il link'}</button>
                  {errore && <div role="alert" style={{ fontSize: 14, color: 'var(--red)' }}>{errore}</div>}
                </div>
              </>
            )}
            <button type="button" className="adm-link" style={{ marginTop: 18 }} onClick={() => { setDimenticata(false); setInviata(false); setErrore(''); }}>
              ← Torna all&apos;accesso
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="adm-section" style={{ paddingTop: 'clamp(50px,8vw,90px)' }}>
      <div style={{ maxWidth: 460, margin: '0 auto', padding: '0 var(--gutter)' }}>
        <form className="panel" onSubmit={entra} style={{ borderRadius: 8, padding: 'clamp(26px,5vw,38px)' }}>
          <div className="adm-kicker">Area riservata</div>
          <h1 className="adm-title" style={{ fontSize: 32, lineHeight: 1, marginTop: 14 }}>Accedi al pannello</h1>
          <p style={{ margin: '14px 0 0', fontSize: 15, color: 'rgba(20,22,26,.65)' }}>
            Accesso riservato alla segreteria della società per pubblicare articoli e foto.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
            <label className="field">
              <span>Email</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="segreteria@atleticairiense.it" autoComplete="username" required />
            </label>
            <label className="field">
              <span>Password</span>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" required />
            </label>
            <button type="submit" className="btn btn--dark" disabled={inCorso}>{inCorso ? 'Accesso…' : 'Entra'}</button>
            <button type="button" className="adm-link" onClick={() => { setDimenticata(true); setErrore(''); }}>Password dimenticata?</button>
            {errore && <div role="alert" style={{ fontSize: 14, color: 'var(--red)' }}>{errore}</div>}
          </div>
        </form>
      </div>
    </section>
  );
}
