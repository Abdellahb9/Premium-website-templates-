/** Consultation days. Used at build time and in the browser. */
export type Half = 'am' | 'pm';
export const dayKeys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;
export type Week = Partial<Record<(typeof dayKeys)[number], Half[]>>;
export const periods = ['this', 'next', 'later', 'any'] as const;
export type Period = (typeof periods)[number];
export type Now = { date: string; minutes: number };
export type Rules = { closedDates: string[]; consultations: Record<Half, { start: string; end: string }> };

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();
export const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** Date and minute of the day at the clinic, wherever the visitor is. */
export function nowAt(timeZone: string, date = new Date()): Now {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

/** First and last day of a period. Weeks run from Monday to Saturday. */
export function rangeOf(period: Period, now: Now): { from: string; to: string } {
  const saturday = addDays(now.date, 6 - (weekday(now.date) || 7));
  if (period === 'this') return { from: now.date, to: saturday };
  if (period === 'next') return { from: addDays(saturday, 2), to: addDays(saturday, 7) };
  if (period === 'later') return { from: addDays(saturday, 9), to: addDays(saturday, 28) };
  return { from: now.date, to: addDays(saturday, 28) };
}

/** Half-days when a doctor consults on a date. A half-day that ends within the hour no longer counts. */
export function halvesOn(date: string, week: Week, rules: Rules, now: Now): Half[] {
  const day = weekday(date);
  if (day === 0 || date < now.date || rules.closedDates.includes(date)) return [];
  return (week[dayKeys[day - 1]!] ?? []).filter((half) => date > now.date || now.minutes < toMinutes(rules.consultations[half].end) - 60);
}

/** Half-days when at least one of these doctors consults during a period. */
export function halvesIn(period: Period, weeks: Week[], rules: Rules, now: Now): Set<Half> {
  const found = new Set<Half>();
  const { from, to } = rangeOf(period, now);
  for (let date = from; date <= to; date = addDays(date, 1)) for (const week of weeks) for (const half of halvesOn(date, week, rules, now)) found.add(half);
  return found;
}
