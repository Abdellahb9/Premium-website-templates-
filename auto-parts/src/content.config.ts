import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Loads a JSON list and remembers its order: the site shows items in the order of the file. */
const list = (path: string) =>
  file(path, { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) });
const order = z.number();

/** A text in each language. French is required; a missing language falls back to French. */
const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });

export const zones = ['freinage', 'suspension', 'filtration', 'moteur', 'transmission', 'refroidissement', 'electricite', 'vision', 'echappement'] as const;
/** One drawing per kind of part, in src/components/PartDrawing.astro */
export const kinds = ['disque', 'plaquettes', 'machoires', 'bidon', 'filtre-huile', 'filtre-air', 'filtre-gazole', 'amortisseur', 'rotule', 'biellette', 'triangle', 'roulement', 'distribution', 'pompe', 'courroie', 'bougie', 'prechauffage', 'embrayage', 'batterie', 'alternateur', 'phare', 'ampoule', 'essuie-glace', 'radiateur', 'silencieux'] as const;
export const measures = ['diameter', 'thickness', 'height', 'width', 'length', 'bore', 'outer', 'inner', 'holes', 'thread', 'taper', 'spacing', 'teeth', 'ribs', 'splines', 'hex', 'rod', 'pulley', 'capacity', 'cranking', 'voltage', 'current', 'power', 'base', 'bulb', 'mount', 'volume', 'standard', 'inlet', 'port'] as const;

/** Cars sold in Morocco. SAMPLE DATA: years and engines are simplified, check them before launch. */
const vehicles = defineCollection({
  loader: list('src/content/vehicles.json'),
  schema: z.object({
    order,
    make: z.string(),
    model: z.string(),
    generation: z.string(),
    from: z.number().int(),
    to: z.number().int(),
    engines: z.array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), name: z.string(), fuel: z.enum(['essence', 'diesel']) })).min(1),
  }),
});

/** SAMPLE BRANDS: invented manufacturers. */
const brands = defineCollection({
  loader: list('src/content/brands.json'),
  schema: z.object({ order, sample: z.boolean(), name: z.string(), level: z.enum(['premium', 'standard', 'budget']), text }),
});

/** SAMPLE CATALOGUE: references, prices, sizes and compatibility are invented. Never use them to order a real part. */
const parts = defineCollection({
  loader: list('src/content/parts.json'),
  schema: z.object({
    order,
    sample: z.boolean(),
    reference: z.string(),
    brand: reference('brands'),
    kind: z.enum(kinds),
    zone: z.enum(zones),
    name: text,
    /** Other words customers use: Darija, workshop slang. Only used by the search. */
    aka: z.string().default(''),
    price: z.number().positive(),
    /** What the price covers */
    unit: z.enum(['piece', 'pair', 'set', 'kit', 'can']),
    /** in = on the shelf, order = ordered on request */
    stock: z.enum(['in', 'order']),
    /** Shown on the home page */
    popular: z.boolean().default(false),
    /** "all", or engine ids of vehicles.json */
    fits: z.union([z.literal('all'), z.array(z.string()).min(1)]),
    /** The first ones, up to the number of letters on the drawing, are marked A, B, C on it. */
    specs: z.array(z.object({ measure: z.enum(measures), value: z.string() })).min(1),
    /** Other references for the same part. Found by the search. */
    equivalents: z.array(z.string()).default([]),
  }),
});

/** SAMPLE DELIVERY: delays and prices to agree with the client's carrier. */
const delivery = defineCollection({
  loader: list('src/content/delivery.json'),
  schema: z.object({ order, place: text, delay: text, price: z.number().min(0) }),
});

export const collections = { vehicles, brands, parts, delivery };
