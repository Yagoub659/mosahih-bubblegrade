import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { fmt, getDict, getLang } from '@/lib/i18n';
import LangToggle from '@/components/LangToggle';
import SignOutButton from '@/components/SignOutButton';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const lang = getLang();
  const t = getDict(lang);
  const sb = createClient();
  const { data: trial } = await sb.from('my_trial_status').select('plan, trial_sheet_limit, sheets_graded, sheets_left').maybeSingle();

  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <Link href="/tests" className="brand">{t.appName}</Link>
          {trial && (trial.plan === 'paid'
            ? <span className="muted">{t.trial.paid}</span>
            : (
              <div className={`meter ${trial.sheets_left === 0 ? 'empty' : ''}`}>
                <span>{trial.sheets_left === 0 ? t.trial.empty : fmt(t.trial.left, { n: trial.sheets_left, m: trial.trial_sheet_limit })}</span>
                <div className="meter-bar" aria-hidden>
                  <span style={{ width: `${trial.trial_sheet_limit ? Math.min(100, (trial.sheets_graded / trial.trial_sheet_limit) * 100) : 100}%` }} />
                </div>
              </div>
            ))}
          <LangToggle current={lang} label={t.nav.language} />
          <SignOutButton label={t.nav.signOut} />
        </div>
      </header>
      <main className="shell">{children}</main>
    </>
  );
}
