import { useTranslation } from '../../i18n/useTranslation';
import { usePageMeta } from '../../components/common/usePageMeta';
import { PRIVACY, TERMS, type LegalDocument } from './legalContent';

function LegalDocumentView({ doc }: { doc: LegalDocument }) {
  usePageMeta(`${doc.title} — FlagQuiz`);

  return (
    <article className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-black text-slate-900 dark:text-white">{doc.title}</h1>
      <p className="mt-1 text-sm text-slate-400">{doc.updated}</p>
      <p className="mt-6 text-slate-600 dark:text-slate-300">{doc.intro}</p>
      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}

export function PrivacyPage() {
  const { locale } = useTranslation();
  return <LegalDocumentView doc={PRIVACY[locale]} />;
}

export function TermsPage() {
  const { locale } = useTranslation();
  return <LegalDocumentView doc={TERMS[locale]} />;
}
