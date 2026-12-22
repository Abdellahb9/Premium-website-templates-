import type { Service } from '../config/site';

export const toMinutes = (time: string) => {
  const [h = 0, m = 0] = time.split(':').map(Number);
  return h * 60 + m;
};
const toTime = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Date and minute of the day at the restaurant, wherever the visitor is. */
export function nowAt(timeZone: string, date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
export const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

type Rules = { hours: Service[]; closedDates: string[]; slotMinutes: number };

/** Bookable times for a date. Past times are left out when the date is today. */
export function slotsFor(date: string, rules: Rules, now: { date: string; minutes: number }) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || date < now.date || rules.closedDates.includes(date)) return [];
  return rules.hours
    .filter((s) => s.days.includes(weekday(date)))
    .map((s) => {
      const times: string[] = [];
      for (let t = toMinutes(s.open); t <= toMinutes(s.lastBooking); t += rules.slotMinutes)
        if (date > now.date || t >= now.minutes + 30) times.push(toTime(t));
      return { id: s.id, times };
    })
    .filter((s) => s.times.length > 0);
}
