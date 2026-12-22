import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { kinds } from './lib/drawings';

/** Loads a JSON list and remembers its order: the site shows items in the order of the file. */
const list = (path: string) =>
  file(path, { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) });
const order = z.number();

/** A text in each language. French is required; a missing language falls back to French. */
const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });

/** Names and units are in src/i18n/*.json, under "measures". */
export const measures = ['weight', 'power', 'digDepth', 'digReach', 'bucket', 'breakout', 'blade', 'load', 'liftHeight', 'forwardReach', 'boom', 'workHeight', 'platformLoad', 'sideReach', 'drum', 'payload', 'skip', 'kva', 'tank', 'autonomy', 'noise', 'lamps', 'width', 'length', 'height', 'heightUp'] as const;

/** What the machines are for. "measure" is the capacity compared inside a family, "bands" cuts it into ranges for the filter. */
const families = defineCollection({
  loader: list('src/content/families.json'),
  schema: z.object({ order, verb: text, name: text, measure: z.enum(measures), bands: z.array(z.number()).min(1) }),
});

/** SAMPLE FLEET: brands, models, figures and prices are invented. */
const machines = defineCollection({
  loader: list('src/content/machines.json'),
  schema: z.object({
    order,
    sample: z.boolean(),
    family: reference('families'),
    /** Chooses the drawing and the common name */
    kind: z.enum(kinds),
    brand: z.string(),
    model: z.string(),
    text,
    /** Metres, as drawn. Cranes, platforms and light towers are drawn raised. The build stops if the drawing would be distorted. */
    length: z.number().positive(),
    height: z.number().positive(),
    /** Must contain the measure of the family. Tonnes, metres, kW, m³, kVA... */
    specs: z.partialRecord(z.enum(measures), z.number()),
    /** Without tax. null = not for rent / not for sale */
    rent: z.object({ day: z.number().optional(), month: z.number() }).nullable(),
    sale: z.object({ price: z.number(), condition: z.enum(['new', 'used']), year: z.number().int().optional(), hours: z.number().int().optional() }).nullable(),
    /** always = never rented without a driver */
    operator: z.enum(['always', 'option', 'none']),
    /** Part of the line-up on the home page: "all" screens, "wide" screens only, or not at all */
    line: z.enum(['all', 'wide']).optional(),
  }).refine((m) => m.rent || m.sale, 'A machine must be for rent, for sale, or both'),
});

/** Common jobs on the home page, with the machines they need. */
const jobs = defineCollection({
  loader: list('src/content/jobs.json'),
  schema: z.object({ order, name: text, text, machines: z.array(reference('machines')).min(1).max(3) }),
});

/** SAMPLE PROJECTS: invented. The photos are stock photos, see CREDITS.md. */
const projects = defineCollection({
  loader: list('src/content/projects.json'),
  schema: ({ image }) => z.object({ order, sample: z.boolean(), name: text, place: text, year: z.number().int(), duration: text, text, photo: image(), alt: text, machines: z.array(reference('machines')).min(1) }),
});

export const collections = { families, machines, jobs, projects };
