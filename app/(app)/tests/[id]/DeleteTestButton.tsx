'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { deleteTestWithImages } from '@/lib/tests';

export default function DeleteTestButton({ testId, label, busyLabel, confirmText, errorText }:
  { testId: string; label: string; busyLabel: string; confirmText: string; errorText: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function go() {
    if (!window.confirm(confirmText)) return;
    setBusy(true); setError('');
    try { await deleteTestWithImages(createClient(), testId); router.replace('/tests'); router.refresh(); }
    catch { setError(errorText); setBusy(false); }
  }
  return (
    <>
      <button type="button" className="btn danger" onClick={go} disabled={busy}>{busy ? busyLabel : label}</button>
      {error && <p className="error" role="alert">{error}</p>}
    </>
  );
}
