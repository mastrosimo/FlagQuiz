import { Link } from 'react-router-dom';
import { useTranslation } from '../i18n/useTranslation';
import { usePageMeta } from '../components/common/usePageMeta';

export function NotFoundPage() {
  const { t } = useTranslation();
  usePageMeta(`${t('notFound.title')} — FlagQuiz`, { noindex: true });

  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-6xl" aria-hidden="true">🏳️</p>
      <h1 className="mt-4 font-display text-3xl font-black text-slate-900 dark:text-white">404</h1>
      <p className="mt-2 text-lg font-semibold text-slate-700 dark:text-slate-200">{t('notFound.title')}</p>
      <p className="mt-1 text-slate-500 dark:text-slate-400">{t('notFound.description')}</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-2xl bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-500"
      >
        {t('notFound.backHome')}
      </Link>
    </div>
  );
}
