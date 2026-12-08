'use client';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function LangToggle({ current, label }: { current: 'en' | 'ar'; label: string }) {
  const router = useRouter();
  async function toggle() {
    const next = current === 'ar' ? 'en' : 'ar';
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    // remember the choice on the account too (ignored when signed out)
    const sb = createClient();
    const { data } = await sb.auth.getUser();
    if (data.user) await sb.from('profiles').update({ preferred_language: next }).eq('id', data.user.id);
    router.refresh();
  }
  return <button type="button" className="btn quiet" onClick={toggle} lang={current === 'ar' ? 'en' : 'ar'}>{label}</button>;
}
