import { site } from '../config/site';

/** The chosen vehicle. It stays in this browser and follows the visitor on every page. */
export type Choice = { engine: string; year: number };
/** n = short number used in the pages' data-fits attributes; parts = how many parts fit. */
export type Engine = { id: string; n: number; name: string; fuel: string; parts: number };
export type Vehicle = { id: string; make: string; model: string; generation: string; from: number; to: number; engines: Engine[] };
const key = `vehicle:${site.base}:${site.url}`;
const changed = 'vehicle-changed';
let memory: string | null = null; // Used when the browser refuses storage.

/** The list written in every page by the layout. */
let list: Vehicle[] | undefined;
export const vehicles = () => (list ??= JSON.parse(document.querySelector('#vehicles')!.textContent!) as Vehicle[]);

/** The chosen vehicle with all its details, or null when nothing valid is saved. */
export function getVehicle() {
  let saved: string | null = memory;
  try { saved = localStorage.getItem(key); } catch { /* private browsing */ }
  try {
    const { engine, year } = JSON.parse(saved ?? 'null') as Choice;
    for (const v of vehicles()) {
      const e = v.engines.find((x) => x.id === engine);
      if (e && year >= v.from && year <= v.to) return { ...v, engine: e, year, short: `${v.make} ${v.model}`, full: `${v.make} ${[v.model, v.generation].filter(Boolean).join(' ')} ${year}, ${e.name}` };
    }
  } catch { /* nothing saved, or damaged */ }
  return null;
}
export type Chosen = NonNullable<ReturnType<typeof getVehicle>>;

export function setVehicle(choice: Choice | null) {
  memory = choice && JSON.stringify(choice);
  try { if (memory) localStorage.setItem(key, memory); else localStorage.removeItem(key); } catch { /* the choice lasts as long as the page */ }
  window.dispatchEvent(new Event(changed));
}
/** Runs now, after each change, and when another tab changes the vehicle. */
export function onVehicle(run: (vehicle: Chosen | null) => void) {
  const update = () => run(getVehicle());
  window.addEventListener(changed, update);
  window.addEventListener('storage', update);
  window.addEventListener('pageshow', (e) => e.persisted && update());
  update();
}
/** "fits" is '*' for every vehicle, or engine numbers separated by spaces. */
export const fitsVehicle = (fits: string, engine: { n: number }) => fits === '*' || fits.split(' ').includes(String(engine.n));
