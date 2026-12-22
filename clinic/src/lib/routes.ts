import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

/** Page addresses, shared by every language: /medecins/, /ar/medecins/, /en/medecins/ */
export const routes = { home: '', specialties: 'specialites', doctors: 'medecins', info: 'infos', appointment: 'rendez-vous' } as const;
export type PageKey = keyof typeof routes;
export const pages = Object.keys(routes) as PageKey[];

const base = site.base.replace(/\/$/, '');

/** Address of a page. A slug opens one specialty: href('specialties', 'fr', 'cardiologie') */
export function href(page: PageKey, locale: Locale, slug?: string): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[page], slug].filter(Boolean);
  return `${base}/${parts.length ? parts.join('/') + '/' : ''}`;
}

/** Opens the request with answers already given. */
export const requestHref = (locale: Locale, answers: Record<string, string>) => `${href('appointment', locale)}?${new URLSearchParams(answers)}`;

/** For getStaticPaths: one page per active language. */
export const localePaths = () =>
  site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));
