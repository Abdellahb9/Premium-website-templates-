import { dateText, nextDate, nowAt, type When } from './format';

/** Refreshes the dates of [data-when] items, hides single events that are over, and puts the soonest first. */
export function refreshEvents(list: HTMLElement) {
  const { timeZone, intl } = list.dataset as { timeZone: string; intl: string };
  const now = nowAt(timeZone);
  const items = [...list.querySelectorAll<HTMLElement>('[data-when]')].map((item) => ({ item, date: nextDate(JSON.parse(item.dataset.when!) as When, item.dataset.end!, now) }));
  const before = items.map((x) => x.item);
  items.sort((a, b) => `${a.date ?? '9'}${a.item.dataset.start}`.localeCompare(`${b.date ?? '9'}${b.item.dataset.start}`));
  if (items.some((x, i) => x.item !== before[i])) list.append(...items.map((x) => x.item));
  let shown = 0;
  for (const { item, date } of items) {
    item.hidden = !date || ++shown > Number(list.dataset.max ?? 99);
    if (!date) continue;
    const set = (key: string, text: string) => item.querySelector(`[data-${key}]`)!.replaceChildren(text);
    set('day', String(Number(date.slice(8))));
    set('month', dateText(date, intl, { month: 'long' }));
    set('weekday', dateText(date, intl, { weekday: 'long' }));
    const link = item.querySelector<HTMLAnchorElement>('[data-message]');
    if (link) {
      const url = new URL(link.href);
      url.search = `?text=${encodeURIComponent(link.dataset.message!.replace('{date}', dateText(date, intl, { weekday: 'long', day: 'numeric', month: 'long' })))}`;
      link.href = url.href;
    }
  }
}
