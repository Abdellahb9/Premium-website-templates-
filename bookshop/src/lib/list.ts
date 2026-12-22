import { site } from '../config/site';

/** The reservation list. It stays in this browser: nothing leaves it until the visitor opens WhatsApp or the mail app. */
export type List = Record<string, number>;
const key = `reservation:${site.base}:${site.url}`;
const changed = 'list-changed';
export const MAX = 99;
let memory: List = {}; // Used when the browser refuses storage.

export function getList(): List {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '{}');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved).filter(([, n]) => Number.isInteger(n) && n > 0 && n <= MAX)) as List;
  } catch {
    return { ...memory };
  }
}
function save(list: List) {
  memory = list;
  try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* private browsing: the list lasts as long as the page */ }
  window.dispatchEvent(new Event(changed));
}
/** Sets a quantity. 0 removes the item. */
export function setQuantity(id: string, quantity: number) {
  const list = getList();
  if (quantity > 0) list[id] = Math.min(MAX, quantity); else delete list[id];
  save(list);
}
export function addAll(items: List) {
  const list = getList();
  for (const [id, n] of Object.entries(items)) list[id] = Math.min(MAX, (list[id] ?? 0) + n);
  save(list);
}
export const clearList = () => save({});
/** Runs now, after each change, and when another tab changes the list. */
export function onList(run: (list: List) => void) {
  const update = () => run(getList());
  window.addEventListener(changed, update);
  window.addEventListener('storage', update);
  window.addEventListener('pageshow', (e) => e.persisted && update());
  update();
}
