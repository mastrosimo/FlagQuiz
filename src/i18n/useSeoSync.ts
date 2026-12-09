import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from './useTranslation';

function setMeta(selector: string, attribute: 'content', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

const SEO_ROUTE_PREFIXES = ['/it', '/en'];
// Pagine che impostano il proprio <title> tramite usePageMeta.
const OWN_TITLE_PATHS = ['/privacy', '/terms'];

export function useSeoSync() {
  const { t, locale } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    // Locale-prefixed SEO pages (home/continent/country) own their full meta
    // tag set via useSeoMeta — skip the generic sitewide sync there.
    if (SEO_ROUTE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return;
    }

    if (OWN_TITLE_PATHS.includes(pathname)) {
      document.documentElement.lang = locale;
      return;
    }

    const title = t('meta.title');
    const description = t('meta.description');

    document.documentElement.lang = locale;
    document.title = title;

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:locale"]', 'content', locale === 'it' ? 'it_IT' : 'en_US');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [t, locale, pathname]);
}
