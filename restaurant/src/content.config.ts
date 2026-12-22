import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Loads a JSON list and remembers its order: the site shows items in the order of the file. */
const list = (path: string) =>
  file(path, { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) });
const order = z.number();

/** A text in each language. French is required; a missing language falls back to French. */
const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });

export const categories = ['oven', 'starters', 'tanjia', 'grill', 'garden', 'sweets', 'drinks'] as const;
export const diets = ['vegetarian', 'vegan', 'glutenFree', 'nutFree'] as const;

const dishes = defineCollection({
  loader: list('src/content/dishes.json'),
  schema: ({ image }) =>
    z.object({
      order,
      category: z.enum(categories),
      name: text,
      description: text,
      /** In the currency set in config/site.ts */
      price: z.number().positive(),
      /** Shown after the price, e.g. "for two" */
      unit: text.optional(),
      diets: z.array(z.enum(diets)).default([]),
      /** Must be ordered the day before */
      orderAhead: z.boolean().default(false),
      photo: image().optional(),
      photoAlt: text.optional(),
      /** Shown in the extract on the home page */
      featured: z.boolean().default(false),
    }),
});

const moments = defineCollection({
  loader: list('src/content/moments.json'),
  schema: ({ image }) =>
    z.object({
      order,
      /** Start of the moment, on the restaurant's clock */
      from: z.string().regex(/^\d\d:\d\d$/),
      label: text,
      title: text,
      text: text,
      photo: image(),
      photoAlt: text,
      /** CSS object-position, to keep the subject in frame */
      focus: z.string().default('50% 50%'),
    }),
});

const gallery = defineCollection({
  loader: list('src/content/gallery.json'),
  schema: ({ image }) => z.object({ order, photo: image(), alt: text, caption: text, size: z.enum(['tall', 'wide', 'small']) }),
});

/** SAMPLE CONTENT: replace with real people and real reviews before launch. */
const team = defineCollection({
  loader: list('src/content/team.json'),
  schema: z.object({ order, sample: z.boolean(), name: text, role: text, text: text }),
});
const testimonials = defineCollection({
  loader: list('src/content/testimonials.json'),
  schema: z.object({ order, sample: z.boolean(), quote: text, author: text }),
});

export const collections = { dishes, moments, gallery, team, testimonials };
