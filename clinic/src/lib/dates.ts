import { site, type Locale } from '../config/site';
import { intlLocale, useTexts } from './i18n';
import { dayKeys, type Week } from './schedule';

// 2024-01-07 was a Sunday, so day n of the week is 2024-01-07 + n.
export const dayName = (day: number, locale: Locale, style: 'long' | 'short' = 'long') =>
  new Intl.DateTimeFormat(intlLocale(locale), { weekday: style, timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 7 + day))).replace('.', '');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "lundi matin, mercredi matin et après-midi" */
export function weekText(week: Week, locale: Locale) {
  const t = useTexts(locale).week;
  return dayKeys
    .map((key, i) => ({ halves: week[key] ?? [], name: dayName(i + 1, locale) }))
    .filter((d) => d.halves.length)
    .map((d) => `${d.name} ${d.halves.length === 2 ? t.both : t[d.halves[0]!]}`)
    .join(locale === 'ar' ? '، ' : ', ');
}

/** Reception hours, one row per group of days. */
export const openingHours = (locale: Locale) =>
  site.hours.map(({ days, open, close }) => ({
    label: days.length > 1 ? `${capital(dayName(days[0]!, locale))} – ${dayName(days.at(-1)!, locale)}` : capital(dayName(days[0]!, locale)),
    time: `${open} – ${close}`,
  }));

const schemaDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const schemaHours = () =>
  site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days.map((d) => schemaDays[d]), opens: h.open, closes: h.close }));

/** "1 médecin", "3 médecins", with the Arabic dual and plurals. */
export function countDoctors(n: number, locale: Locale) {
  const forms = useTexts(locale).doctorCount as Record<string, string>;
  return (forms[new Intl.PluralRules(intlLocale(locale)).select(n)] ?? forms.other!).replace('{n}', String(n));
}
