'use client';

import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase';

/** Scelta di una nuova password: dopo il link "Password dimenticata" oppure da "Cambia password". */
export default function NuovaPassword({ onFatto, onAnnulla }: { onFatto: () => void; onAnnulla?: () => void }) {
  const [password, setPassword] = useState('');
  const [ripeti, setRipeti] = useState('');
  const [errore, setErrore] = useState('');
  const [inCorso, setInCorso] = useState(false);

  async function salva(e: React.FormEvent) {
    e.preventDefault();
    setErrore('');
    if (password.length < 8) return setErrore('La password deve avere almeno 8 caratteri.');
    if (password !== ripeti) return setErrore('Le due password non coincidono.');
    setInCorso(true);
    const { error } = await supabaseBrowser().auth.updateUser({ password });
    setInCorso(false);
    if (error) return setErrore(`Password non salvata: ${error.message}`);
    onFatto();
  }

  return (
    <section className="adm-section" style={{ paddingTop: 'clamp(50px,8vw,90px)' }}>
      <div style={{ maxWidth: 460, margin: '0 auto', padding: '0 var(--gutter)' }}>
        <form className="panel" onSubmit={salva} style={{ borderRadius: 8, padding: 'clamp(26px,5vw,38px)' }}>
          <div className="adm-kicker">Area riservata</div>
          <h1 className="adm-title" style={{ fontSize: 32, lineHeight: 1, marginTop: 14 }}>Nuova password</h1>
          <p style={{ margin: '14px 0 0', fontSize: 15, color: 'rgba(20,22,26,.66)' }}>Scegli una password di almeno 8 caratteri.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
            <label className="field">
              <span>Nuova password</span>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required minLength={8} />
            </label>
            <label className="field">
              <span>Ripeti la password</span>
              <input className="input" type="password" value={ripeti} onChange={(e) => setRipeti(e.target.value)} autoComplete="new-password" required minLength={8} />
            </label>
            <button type="submit" className="btn btn--dark" disabled={inCorso}>{inCorso ? 'Salvo…' : 'Salva la password'}</button>
            {onAnnulla && (
              <button type="button" className="adm-link" onClick={onAnnulla}>Annulla</button>
            )}
            {errore && <div role="alert" style={{ fontSize: 14, color: 'var(--red)' }}>{errore}</div>}
          </div>
        </form>
      </div>
    </section>
  );
}
