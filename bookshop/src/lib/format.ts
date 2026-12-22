/** Numbers and dates, usable both while building and in the browser. */
export type Forms = Record<string, string>;

/** "1 livre", "3 livres", with the Arabic dual and plurals. */
export const count = (n: number, forms: Forms, intl: string) =>
  (forms[new Intl.PluralRules(intl).select(n)] ?? forms.other!).replace('{n}', String(n));

/** 120 → "120 MAD", 2.5 → "2,50 MAD" */
export const price = (n: number, label: string, intl: string) => {
  // "fr-MA" and "ar-MA" would write 1.250, easily read as 1,25: use a space instead.
  const number = new Intl.NumberFormat(intl.startsWith('en') ? intl : 'fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
  return `${number.replace(/\s/g, '\u00a0')}\u00a0${label}`;
};

export const dateText = (date: string, intl: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(intl, { timeZone: 'UTC', ...options }).format(new Date(`${date}T12:00:00Z`));

/** Date and time at the shop, wherever the visitor is. */
export function nowAt(timeZone: string, date = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date).map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
export const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
export const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

export type When = { date: string } | { weekday: number; nth?: number | undefined };
/** Next date of an event that is not over yet, or null for a single event in the past. */
export function nextDate(when: When, end: string, now: { date: string; time: string }): string | null {
  const first = now.time >= end ? addDays(now.date, 1) : now.date;
  if ('date' in when) return when.date >= first ? when.date : null;
  for (let i = 0, d = first; i < 70; i++, d = addDays(d, 1))
    if (weekday(d) === when.weekday && (!when.nth || Math.ceil(Number(d.slice(8)) / 7) === when.nth)) return d;
  return null;
}

/** Next days when the shop is open and still has an hour before closing. */
export function openDays(hours: { days: number[]; close: string }[], closed: string[], now: { date: string; time: string }, n: number) {
  const days: string[] = [];
  for (let i = 0, d = now.date; i < 60 && days.length < n; i++, d = addDays(d, 1)) {
    const last = hours.filter((h) => h.days.includes(weekday(d))).map((h) => h.close).sort().at(-1);
    if (last && !closed.includes(d) && (i > 0 || Number(now.time.slice(0, 2)) + 1 < Number(last.slice(0, 2)))) days.push(d);
  }
  return days;
}
