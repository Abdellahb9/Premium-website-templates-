import { site, type Locale } from '../config/site';
import fr from '../i18n/fr.json';
import ar from '../i18n/ar.json';
import en from '../i18n/en.json';

export type Dictionary = typeof fr;
// Typing ar and en as the French dictionary makes the type check fail when a key is missing.
const dictionaries: Record<Locale, Dictionary> = { fr, ar, en };

export const defaultLocale = site.locales[0]!;
export const useTexts = (locale: Locale) => dictionaries[locale];
export const direction = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr');
export const intlLocale = (locale: Locale) => ({ fr: 'fr-MA', ar: 'ar-MA-u-nu-latn', en: 'en-GB' })[locale];

/** Picks a language in a content text, or French when it is missing. */
export const pick = (text: { fr: string; ar?: string; en?: string }, locale: Locale) => text[locale] ?? text.fr;

/** Replaces {name} markers in a text. */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

export const formatPrice = (price: number, locale: Locale) =>
  `${price} ${site.currency === 'MAD' && locale !== 'en' ? (locale === 'ar' ? 'درهم' : 'DH') : site.currency}`;
