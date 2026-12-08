'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { Dict } from '@/lib/i18n';

export default function LoginForm({ t }: { t: Dict['login'] }) {
  const router = useRouter();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(''); setNotice('');
    const sb = createClient();
    try {
      if (mode === 'in') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace('/tests'); router.refresh();
      } else {
        const { data, error } = await sb.auth.signUp({
          email, password,
          options: { data: { full_name: name }, emailRedirectTo: `${location.origin}/auth/callback` },
        });
        if (error) throw error;
        if (data.session) { router.replace('/tests'); router.refresh(); }   // email confirmation switched off
        else setNotice(t.checkEmail);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit}>
      <h1>{mode === 'in' ? t.signInTitle : t.signUpTitle}</h1>
      {mode === 'up' && (
        <label className="field">{t.fullName}
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </label>
      )}
      <label className="field">{t.email}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" dir="ltr" required />
      </label>
      <label className="field">{t.password}
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8}
          autoComplete={mode === 'in' ? 'current-password' : 'new-password'} dir="ltr" required />
        {mode === 'up' && <span className="muted" style={{ fontWeight: 400, fontSize: '.875rem' }}>{t.passwordHint}</span>}
      </label>
      <button className="btn primary" type="submit" disabled={busy} style={{ width: '100%' }}>
        {busy ? t.working : mode === 'in' ? t.signIn : t.signUp}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
      {notice && <p className="ok-text" role="status">{notice}</p>}
      <p style={{ marginTop: '1rem', marginBottom: 0 }}>
        <button type="button" className="btn quiet" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setError(''); setNotice(''); }}>
          {mode === 'in' ? t.toSignUp : t.toSignIn}
        </button>
      </p>
    </form>
  );
}
