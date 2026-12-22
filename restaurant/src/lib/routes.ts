import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

/** Page addresses, shared by every language: /carte/, /ar/carte/, /en/carte/ */
export const routes = { home: '', menu: 'carte', about: 'maison', gallery: 'galerie', booking: 'reserver' } as const;
export type PageKey = keyof typeof routes;

const base = site.base.replace(/\/$/, '');

export function href(page: PageKey, locale: Locale): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[page]].filter(Boolean);
  return `${base}/${parts.length ? parts.join('/') + '/' : ''}`;
}

/** For getStaticPaths: one page per active language. */
export const localePaths = () =>
  site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));

export const visiblePages = (): PageKey[] =>
  (Object.keys(routes) as PageKey[]).filter((key) => key !== 'gallery' || site.sections.gallery);
