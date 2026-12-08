import { getDict, getLang } from '@/lib/i18n';
import LangToggle from '@/components/LangToggle';
import LoginForm from './LoginForm';

export default function LoginPage() {
  const lang = getLang();
  const t = getDict(lang);
  return (
    <div className="auth">
      <div className="panel">
        <div className="auth-top">
          <strong>{t.appName}</strong>
          <LangToggle current={lang} label={t.nav.language} />
        </div>
        <p className="muted">{t.tagline}</p>
        <LoginForm t={t.login} />
      </div>
    </div>
  );
}
