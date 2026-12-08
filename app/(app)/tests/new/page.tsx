import { getDict } from '@/lib/i18n';
import NewTestForm from './NewTestForm';

export default function NewTestPage() {
  const t = getDict();
  return (
    <>
      <div className="page-head"><h1>{t.newTest.title}</h1></div>
      <NewTestForm t={t.newTest} generic={t.errors.generic} />
    </>
  );
}
