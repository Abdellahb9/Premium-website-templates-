import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

/** Page addresses, shared by every language: /catalogue/, /ar/catalogue/, /en/catalogue/ */
export const routes = { home: '', catalog: 'catalogue', brands: 'marques', delivery: 'livraison-retours', contact: 'contact', quote: 'devis' } as const;
export type PageKey = keyof typeof routes;
export const menu = (['catalog', 'brands', 'delivery', 'contact'] as const).filter((p) => (p !== 'brands' || site.sections.brands) && (p !== 'delivery' || site.sections.delivery));

const base = site.base.replace(/\/$/, '');

/** Address of a page. A slug opens one part: href('catalog', 'fr', 'ts-2801-24') */
export function href(page: PageKey, locale: Locale, slug?: string): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[page], slug].filter(Boolean);
  return `${base}/${parts.length ? parts.join('/') + '/' : ''}`;
}
export const filterHref = (locale: Locale, filters: Record<string, string>) => `${href('catalog', locale)}?${new URLSearchParams(filters)}`;

/** For getStaticPaths: one page per active language. */
export const localePaths = () =>
  site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));
