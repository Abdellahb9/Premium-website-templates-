import type { ImageMetadata } from 'astro';
import { site, type Locale } from '../config/site';

/** Screenshots made by tools/captures.mjs: <id>-desktop-<language>.webp and <id>-phone-<language>.webp */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/screens/*.webp', { eager: true });
export function screen(id: string, device: 'desktop' | 'phone', locale: Locale) {
  const found = files[`../assets/screens/${id}-${device}-${locale}.webp`];
  if (!found) throw new Error(`Missing screenshot: src/assets/screens/${id}-${device}-${locale}.webp`);
  return found.default;
}
/** The phone shows another language than the computer, so both are seen at once. */
export const phoneLocale = (locale: Locale): Locale => (locale === 'ar' || !site.locales.includes('ar') ? 'fr' : 'ar');
