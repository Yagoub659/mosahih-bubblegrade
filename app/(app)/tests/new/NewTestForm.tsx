'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { cleanKey } from '@/lib/tests';
import { fmt } from '@/lib/fmt';
import type { Dict } from '@/lib/i18n';
import KeyEditor from '@/components/KeyEditor';

export default function NewTestForm({ t, generic }: { t: Dict['newTest']; generic: string }) {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [n, setN] = useState(20);
  const [key, setKey] = useState<string[]>(Array(20).fill(''));
  const [paste, setPaste] = useState('');
  const [pasteErr, setPasteErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function resize(raw: string) {
    const v = Math.max(1, Math.min(50, Math.floor(Number(raw)) || 1));
    setN(v);
    setKey((old) => Array.from({ length: v }, (_, i) => old[i] ?? ''));
  }
  function applyPaste() {
    const { key: k, invalid } = cleanKey(paste);
    setPasteErr(invalid ? t.keyInvalid : '');
    if (!k) return;
    setKey(Array.from({ length: n }, (_, i) => k[i] ?? ''));
  }

  const missing = key.filter((k) => !k).length;
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) { setError(t.titleRequired); return; }
    if (missing) return;
    setBusy(true); setError('');
    const { data, error } = await createClient()
      .from('tests').insert({ title: title.trim(), num_questions: n, answer_key: key.join('') }).select('id').single();
    if (error || !data) { setError(generic); setBusy(false); return; }
    router.push(`/tests/${data.id}`); router.refresh();
  }

  return (
    <form onSubmit={save}>
      <div className="panel" style={{ marginBottom: '1rem' }}>
        <div className="row">
          <label className="field" style={{ flex: '1 1 260px', marginBottom: 0 }}>{t.testTitle}
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.testTitlePlaceholder} maxLength={120} required />
          </label>
          <label className="field" style={{ flex: '0 0 190px', marginBottom: 0 }}>{t.numQuestions}
            <input type="number" min={1} max={50} value={n} onChange={(e) => resize(e.target.value)} dir="ltr" />
          </label>
        </div>
      </div>

      <div className="panel">
        <h2>{t.answerKey}</h2>
        <p className="muted">{t.keyHint}</p>
        <div className="row" style={{ marginBottom: '1.25rem' }}>
          <label className="field" style={{ flex: '1 1 260px', marginBottom: 0, fontWeight: 400 }}>{t.paste}
            <input type="text" value={paste} onChange={(e) => setPaste(e.target.value)} dir="ltr" className="keystring" autoCapitalize="characters" spellCheck={false} />
          </label>
          <button type="button" className="btn" onClick={applyPaste}>{t.apply}</button>
        </div>
        {pasteErr && <p className="error" role="alert">{pasteErr}</p>}
        <KeyEditor value={key} onChange={setKey} />
        <p style={{ marginTop: '1rem', marginBottom: 0 }} className={missing ? 'muted' : 'ok-text'} role="status">
          {missing ? fmt(t.missing, { n: missing }) : t.complete}
        </p>
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      <div className="row" style={{ marginTop: '1.25rem' }}>
        <button className="btn primary" type="submit" disabled={busy || missing > 0}>{busy ? t.saving : t.save}</button>
        <Link href="/tests" className="btn quiet">{t.cancel}</Link>
      </div>
    </form>
  );
}
