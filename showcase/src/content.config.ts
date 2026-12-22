import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });

/** One row each, in the order of the file. The id is also the key in config "demos", in theme.css and in the screenshot names. */
const sites = defineCollection({
  loader: file('src/content/sites.json', { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) }),
  schema: z.object({
    order: z.number(), name: text, sector: text, summary: text,
    /** What the visitor should try, and the page of the demo where it happens (without language). */
    feature: text, featureLink: text, featurePath: z.string(),
    /** Which part of the screenshot shows in the slice at the top. x (computer): 0 = start of the line, 100 = end. y (phone): 0 = top, 100 = bottom. */
    slice: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
  }),
});
export const collections = { sites };
