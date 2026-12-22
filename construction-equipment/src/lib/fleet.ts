import type { CollectionEntry } from 'astro:content';
import type { Locale } from '../config/site';
import { site } from '../config/site';
import { getList } from './content';
import { number, put, withUnit } from './format';
import { intlLocale, pick, useTexts } from './i18n';
import { href } from './routes';

export type Machine = CollectionEntry<'machines'>;
export type Family = CollectionEntry<'families'>;
type Measure = keyof Machine['data']['specs'];

/** Everything the pages show about the machines, in one language. Machines of a family go from small to large. */
export async function getFleet(locale: Locale) {
  const t = useTexts(locale), intl = intlLocale(locale);
  const families = await getList('families');
  const familyOf = (m: Machine) => families.find((f) => f.id === m.data.family.id)!;
  const capacityOf = (m: Machine) => {
    const value = m.data.specs[familyOf(m).data.measure];
    if (value === undefined) throw new Error(`machines.json: ${m.id} needs "${familyOf(m).data.measure}" in its specs, the capacity of its family`);
    return value;
  };
  const machines = (await getList('machines')).sort((a, b) => familyOf(a).data.order - familyOf(b).data.order || capacityOf(a) - capacityOf(b));
  const spec = (measure: Measure, value: number) => withUnit(value, t.measures[measure].unit, intl);
  const money = (n: number) => `${number(n, intl)}\u00a0${pick(site.currency.label, locale)}`;
  const view = (m: Machine) => {
    const d = m.data, family = familyOf(m), measure = family.data.measure, kind = t.kinds[d.kind];
    return {
      id: m.id, data: d, family, kind, measure, capacity: capacityOf(m),
      code: `${d.brand} ${d.model}`,
      name: `${kind} ${d.brand} ${d.model}`,
      capacityText: spec(measure, capacityOf(m)),
      specs: (Object.entries(d.specs) as [Measure, number][]).map(([key, value]) => ({ key, label: t.measures[key].label, value, text: spec(key, value) })),
      day: d.rent?.day ? money(d.rent.day) : null,
      month: d.rent ? money(d.rent.month) : null,
      price: d.sale ? money(d.sale.price) : null,
      age: d.sale ? (d.sale.condition === 'new' ? t.card.new : put(t.card.used, { year: d.sale.year ?? '', hours: number(d.sale.hours ?? 0, intl) })) : null,
      url: href('fleet', locale, m.id),
    };
  };
  return { families, machines: machines.map(view), spec, money };
}
export type View = Awaited<ReturnType<typeof getFleet>>['machines'][number];
