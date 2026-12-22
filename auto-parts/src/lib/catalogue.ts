import type { CollectionEntry } from 'astro:content';
import { getList } from './content';
import type { Vehicle } from './vehicle';

export type Part = CollectionEntry<'parts'>;
let cache: Promise<{ parts: Part[]; vehicles: Vehicle[]; fitsOf: (part: Part) => string }> | undefined;

/** Parts and vehicles, with the numbers that link them. Stops the build when a part names an unknown engine. */
export const getCatalogue = () => (cache ??= load());
async function load() {
  const parts = await getList('parts');
  let n = 0;
  const vehicles: Vehicle[] = (await getList('vehicles')).map(({ id, data }) => ({
    id, make: data.make, model: data.model, generation: data.generation, from: data.from, to: data.to,
    engines: data.engines.map((e) => ({ ...e, n: n++, parts: parts.filter((p) => p.data.fits === 'all' || p.data.fits.includes(e.id)).length })),
  }));
  const numbers = new Map(vehicles.flatMap((v) => v.engines.map((e) => [e.id, e.n] as const)));
  const fitsOf = ({ id, data }: Part) =>
    data.fits === 'all' ? '*' : data.fits.map((engine) => {
      const number = numbers.get(engine);
      if (number === undefined) throw new Error(`Part ${id}: engine "${engine}" is not in vehicles.json`);
      return number;
    }).join(' ');
  return { parts, vehicles, fitsOf };
}
