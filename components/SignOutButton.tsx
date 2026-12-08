'use client';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function SignOutButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button type="button" className="btn quiet" onClick={async () => { await createClient().auth.signOut(); router.replace('/login'); router.refresh(); }}>
      {label}
    </button>
  );
}
