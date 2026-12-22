import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

/** Page addresses, shared by every language: /materiel/, /ar/materiel/, /en/materiel/ */
export const routes = { home: '', fleet: 'materiel', compare: 'comparer', terms: 'location-vente', projects: 'chantiers', quote: 'devis' } as const;
export type PageKey = keyof typeof routes;
export const menu = (['fleet', 'terms', 'projects'] as const).filter((p) => p !== 'projects' || site.sections.projects);

const base = site.base.replace(/\/$/, '');

/** Address of a page. A slug opens one machine: href('fleet', 'fr', 'ke-220') */
export function href(page: PageKey, locale: Locale, slug?: string): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[page], slug].filter(Boolean);
  return `${base}/${parts.length ? parts.join('/') + '/' : ''}`;
}
export const filterHref = (locale: Locale, filters: Record<string, string>) => `${href('fleet', locale)}?${new URLSearchParams(filters)}`;

/** For getStaticPaths: one page per active language. */
export const localePaths = () =>
  site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));
