import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

/** Page addresses, shared by every language: /livres/, /ar/livres/, /en/livres/ */
export const routes = { home: '', catalog: 'livres', supplies: 'fournitures', events: 'rencontres', contact: 'contact', list: 'ma-liste' } as const;
export type PageKey = keyof typeof routes;
/** The index tabs. Home is the shop name, the list is the red ribbon. */
export const tabs = (['catalog', 'supplies', 'events', 'contact'] as const).filter((p) => p !== 'events' || site.sections.events);

const base = site.base.replace(/\/$/, '');

/** Address of a page. A slug opens one book: href('catalog', 'fr', 'vent-dest') */
export function href(page: PageKey, locale: Locale, slug?: string): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[page], slug].filter(Boolean);
  return `${base}/${parts.length ? parts.join('/') + '/' : ''}`;
}
export const filterHref = (locale: Locale, filters: Record<string, string>) => `${href('catalog', locale)}?${new URLSearchParams(filters)}`;

/** For getStaticPaths: one page per active language. */
export const localePaths = () =>
  site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));
