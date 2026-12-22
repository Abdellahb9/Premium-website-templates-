import { site } from '../config/site';

/** The quote list and the comparison. They stay in this browser: nothing leaves it until the visitor opens WhatsApp or the mail app. */
export type Mode = 'rent' | 'buy';
export type Line = { id: string; mode: Mode; n: number };
export const MAX = 20;
export const MAX_COMPARED = 3;
const changed = 'store-changed';
const memory: Record<string, unknown> = {}; // Used when the browser refuses storage.
const keyOf = (name: string) => `${name}:${site.base}:${site.url}`;

function read(name: string): unknown[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(keyOf(name)) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return (memory[name] as unknown[]) ?? [];
  }
}
function save(name: string, value: unknown[]) {
  memory[name] = value;
  try { localStorage.setItem(keyOf(name), JSON.stringify(value)); } catch { /* private browsing: it lasts as long as the page */ }
  window.dispatchEvent(new Event(changed));
}

const isLine = (x: unknown): x is Line => {
  const l = x as Line | null;
  return !!l && typeof l === 'object' && typeof l.id === 'string' && (l.mode === 'rent' || l.mode === 'buy') && Number.isInteger(l.n) && l.n > 0 && l.n <= MAX;
};
export const getQuote = () => read('quote').filter(isLine);
export const inQuote = (id: string, mode?: Mode) => getQuote().some((l) => l.id === id && (!mode || l.mode === mode));
/** Sets a quantity. 0 removes the line. */
export function setLine(id: string, mode: Mode, n: number) {
  const lines = getQuote(), at = lines.findIndex((l) => l.id === id && l.mode === mode);
  if (n <= 0) lines.splice(at, at < 0 ? 0 : 1);
  else if (at < 0) lines.push({ id, mode, n: Math.min(n, MAX) });
  else lines[at]!.n = Math.min(n, MAX);
  save('quote', lines);
}
/** Changes a line from rental to purchase or back, and merges it with one that already exists. */
export function changeMode(id: string, from: Mode, to: Mode) {
  const lines = getQuote(), line = lines.find((l) => l.id === id && l.mode === from), other = lines.find((l) => l.id === id && l.mode === to);
  if (!line || from === to) return;
  if (other) { other.n = Math.min(MAX, other.n + line.n); lines.splice(lines.indexOf(line), 1); } else line.mode = to;
  save('quote', lines);
}
export const removeMachine = (id: string) => save('quote', getQuote().filter((l) => l.id !== id));

export const getCompared = () => [...new Set(read('compare').filter((x): x is string => typeof x === 'string'))].slice(0, MAX_COMPARED);
export const setCompared = (ids: string[]) => save('compare', ids.slice(0, MAX_COMPARED));

/** Runs now, after each change, and when another tab changes something. */
export function onStore(run: () => void) {
  window.addEventListener(changed, run);
  window.addEventListener('storage', run);
  window.addEventListener('pageshow', (e) => e.persisted && run());
  run();
}
