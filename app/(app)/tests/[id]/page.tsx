import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getDict, getLang } from '@/lib/i18n';
import DeleteTestButton from './DeleteTestButton';

export default async function TestDetail({ params }: { params: { id: string } }) {
  const lang = getLang();
  const t = getDict(lang);
  const sb = createClient();
  const { data: test } = await sb.from('tests').select('id, title, num_questions, answer_key, created_at').eq('id', params.id).maybeSingle();

  if (!test) {
    return (<><div className="page-head"><h1>{t.detail.notFound}</h1></div><Link href="/tests" className="btn">{t.detail.back}</Link></>);
  }
  const { data: subs } = await sb.from('submissions')
    .select('id, student_id_text, student_name, score, total, status, created_at').eq('test_id', test.id).order('created_at', { ascending: false });
  const groups = (test.answer_key as string).match(/.{1,10}/g) ?? [];

  return (
    <>
      <p style={{ marginTop: '1.5rem' }}><Link href="/tests" className="muted">← {t.detail.back}</Link></p>
      <div className="page-head" style={{ marginTop: '.5rem' }}>
        <div>
          <h1>{test.title}</h1>
          <span className="stat">{test.num_questions} {t.tests.questions}</span>
        </div>
      </div>

      <section className="panel" style={{ marginBottom: '1rem' }}>
        <h2>{t.detail.key}</h2>
        <p className="keystring" style={{ margin: 0 }}>{groups.join(' ')}</p>
      </section>

      <section className="panel" style={{ marginBottom: '1.5rem' }}>
        <h2>{t.detail.submissions}</h2>
        {(subs?.length ?? 0) === 0 ? (
          <div className="empty" style={{ padding: '1.5rem 0' }}>
            <p style={{ fontWeight: 600, marginBottom: '.25rem' }}>{t.detail.noSubmissions}</p>
            <p className="muted" style={{ marginBottom: 0 }}>{t.detail.noSubmissionsBody}</p>
          </div>
        ) : (
          <table>
            <thead><tr><th>{t.detail.student}</th><th>{t.detail.score}</th><th>{t.detail.status}</th></tr></thead>
            <tbody>
              {subs!.map((s) => (
                <tr key={s.id}>
                  <td>{s.student_name || <span dir="ltr">{s.student_id_text}</span>}</td>
                  <td dir="ltr" style={{ textAlign: 'start' }}>{s.score} / {s.total}</td>
                  <td><span className={`badge ${s.status}`}>{t.detail[`status_${s.status as 'graded' | 'needs_review' | 'reviewed'}`]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <DeleteTestButton testId={test.id} label={t.detail.delete} busyLabel={t.detail.deleting}
        confirmText={t.detail.confirmDelete} errorText={t.errors.generic} />
    </>
  );
}
