import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Loads a JSON list and remembers its order: the site shows items in the order of the file. */
const list = (path: string) =>
  file(path, { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) });
const order = z.number();

/** A text in each language. French is required; a missing language falls back to French. */
const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });

export const genres = ['roman', 'polar', 'poesie', 'essai', 'pratique', 'jeunesse', 'bd'] as const;
export const ages = ['0-3', '4-7', '8-11', '12-15', '16+'] as const;
export const shelves = ['cahiers', 'ecrire', 'tracer', 'colorier', 'ranger'] as const;

/** SAMPLE CATALOGUE: books, authors and publishers are invented. Replace before launch. */
const books = defineCollection({
  loader: list('src/content/books.json'),
  schema: ({ image }) =>
    z.object({
      order,
      sample: z.boolean(),
      title: z.string(),
      author: z.string(),
      publisher: z.string(),
      language: z.enum(['fr', 'ar', 'en']),
      /** For Arabic books: the title explained to French and English readers. Also found by the search. */
      gloss: z.object({ fr: z.string(), en: z.string() }).optional(),
      genre: z.enum(genres),
      age: z.enum(ages),
      price: z.number().positive(),
      pages: z.number().int().positive(),
      year: z.number().int(),
      /** Real proportions of the cover: pocket, large, square picture book, comic */
      format: z.enum(['poche', 'grand', 'album', 'bd']),
      /** in = on the shelf, order = ordered on request */
      stock: z.enum(['in', 'order']),
      summary: text,
      /** Handwritten in the margin. "by" is an id of booksellers.json */
      note: z.object({ by: reference('booksellers'), text }).optional(),
      /** Shown on the home page */
      pick: z.boolean().default(false),
      /** Scan of the real cover, in src/assets/covers. Replaces the drawn one. */
      photo: image().optional(),
      cover: z.object({
        motif: z.enum(['arcs', 'soleil', 'vagues', 'marches', 'points', 'lune', 'fenetres', 'feuille', 'rails', 'cible', 'zigzag', 'lignes']),
        paper: z.enum(['jaune', 'vert', 'rose', 'ciel', 'rouge', 'encre', 'page', 'ligne']),
        shape: z.enum(['jaune', 'vert', 'rose', 'ciel', 'rouge', 'encre', 'page', 'ligne']),
        type: z.enum(['display', 'text', 'hand']).default('display'),
      }),
    }),
});

/** SAMPLE TEAM: invented people. */
const booksellers = defineCollection({
  loader: list('src/content/booksellers.json'),
  schema: z.object({ order, sample: z.boolean(), name: text, shelf: text }),
});

const supplies = defineCollection({
  loader: list('src/content/supplies.json'),
  schema: z.object({ order, name: text, detail: text, shelf: z.enum(shelves), price: z.number().positive() }),
});

/** SAMPLE LISTS: examples, not official school lists. */
const schoolLists = defineCollection({
  loader: list('src/content/schoolLists.json'),
  schema: z.object({ order, level: text, items: z.array(z.object({ supply: reference('supplies'), quantity: z.number().int().positive() })).min(3) }),
});

/** SAMPLE PROGRAMME. The next date is worked out from the rule, so the page never shows an old one. */
const events = defineCollection({
  loader: list('src/content/events.json'),
  schema: z.object({
    order,
    title: text,
    text: text,
    audience: text,
    /** Every week: { weekday }. Once a month: { weekday, nth: 1 } = the first one. Once: { date: '2027-02-13' }. 0 = Sunday. */
    when: z.union([z.object({ date: z.string().regex(/^\d{4}-\d\d-\d\d$/) }), z.object({ weekday: z.number().min(0).max(6), nth: z.number().min(1).max(4).optional() })]),
    start: z.string().regex(/^\d\d:\d\d$/),
    end: z.string().regex(/^\d\d:\d\d$/),
    /** 0 = free */
    price: z.number().min(0),
    seats: z.number().int().positive(),
    note: z.object({ by: reference('booksellers'), text }).optional(),
  }),
});

export const collections = { books, booksellers, supplies, schoolLists, events };
