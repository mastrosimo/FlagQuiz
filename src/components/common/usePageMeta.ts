import { useEffect } from 'react';

/** Titolo (e opzionale noindex) per pagine che non hanno SEO dedicata (404, legali). */
export function usePageMeta(title: string, options: { noindex?: boolean } = {}) {
  const { noindex = false } = options;
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    let robots: HTMLMetaElement | null = null;
    if (noindex) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      document.head.appendChild(robots);
    }
    return () => {
      document.title = previousTitle;
      robots?.remove();
    };
  }, [title, noindex]);
}
