import { site, type Locale } from '../config/site';
import { defaultLocale } from './i18n';

const base = site.base.replace(/\/$/, '');
export const asset = (path: string) => `${base}/${path}`;
export const home = (locale: Locale) => `${base}/${locale === defaultLocale ? '' : `${locale}/`}`;

/** A page of a demo, in the visitor's language. French has no prefix in the demos. */
export function demo(id: string, locale: Locale, path = '') {
  const root = site.demos[id];
  if (!root) throw new Error(`No address for "${id}" in "demos", src/config/site.ts`);
  return `${root.replace(/\/?$/, '/')}${locale === 'fr' ? '' : `${locale}/`}${path}`;
}
/** For getStaticPaths: one page per active language. */
export const localePaths = () => site.locales.map((locale) => ({ params: { locale: locale === defaultLocale ? undefined : locale }, props: { locale } }));
