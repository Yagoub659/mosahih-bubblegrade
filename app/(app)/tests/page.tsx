import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getDict, getLang } from '@/lib/i18n';

export default async function TestsPage() {
  const lang = getLang();
  const t = getDict(lang);
  const { data: tests, error } = await createClient()
    .from('tests')
    .select('id, title, num_questions, created_at, submissions(count)')
    .order('created_at', { ascending: false });
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA' : 'en-GB', { dateStyle: 'medium' });

  return (
    <>
      <div className="page-head">
        <h1>{t.tests.title}</h1>
        <Link href="/tests/new" className="btn primary">{t.tests.newTest}</Link>
      </div>
      {error && <p className="error" role="alert">{t.errors.generic}</p>}
      {!error && (tests?.length ?? 0) === 0 ? (
        <div className="panel empty">
          <h2>{t.tests.emptyTitle}</h2>
          <p className="muted">{t.tests.emptyBody}</p>
          <Link href="/tests/new" className="btn primary">{t.tests.newTest}</Link>
        </div>
      ) : (
        <ul className="test-list">
          {tests?.map((x) => {
            const count = (x.submissions as unknown as { count: number }[])?.[0]?.count ?? 0;
            return (
              <li key={x.id}>
                <Link href={`/tests/${x.id}`} className="test-item">
                  <span>
                    <span className="title">{x.title}</span><br />
                    <span className="stat">{x.num_questions} {t.tests.questions} · {t.tests.created} {date.format(new Date(x.created_at))}</span>
                  </span>
                  <span className="stat">{count} {t.tests.sheets}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
