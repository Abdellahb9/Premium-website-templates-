import { site, type Locale } from '../config/site';
import { intlLocale } from './i18n';

const week = [1, 2, 3, 4, 5, 6, 0];
// 2024-01-07 was a Sunday, so day n of the week is 2024-01-07 + n.
const dayName = (day: number, locale: Locale) => {
  const name = new Intl.DateTimeFormat(intlLocale(locale), { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2024, 0, 7 + day)));
  return name.charAt(0).toUpperCase() + name.slice(1);
};

/** Opening hours with identical neighbouring days joined: "Tuesday – Saturday". */
export function openingHours(locale: Locale) {
  const rows: { days: number[]; times: string[] }[] = [];
  for (const day of week) {
    const times = site.hours.filter((s) => s.days.includes(day)).map((s) => `${s.open} – ${s.close}`);
    const last = rows.at(-1);
    if (last && last.times.join() === times.join()) last.days.push(day);
    else rows.push({ days: [day], times });
  }
  return rows.map(({ days, times }) => ({
    label: days.length > 1 ? `${dayName(days[0]!, locale)} – ${dayName(days.at(-1)!, locale)}` : dayName(days[0]!, locale),
    times,
  }));
}

/** Days without any service, for the booking form. */
export const closedDays = (locale: Locale) =>
  week.filter((day) => !site.hours.some((s) => s.days.includes(day))).map((day) => dayName(day, locale)).join(locale === 'ar' ? '، ' : ', ');

const schemaDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const schemaHours = () =>
  site.hours.map((s) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: s.days.map((d) => schemaDays[d]), opens: s.open, closes: s.close }));
