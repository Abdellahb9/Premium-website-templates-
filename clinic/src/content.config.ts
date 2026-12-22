import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Loads a JSON list and remembers its order: the site shows items in the order of the file. */
const list = (path: string) =>
  file(path, { parser: (raw) => (JSON.parse(raw) as Record<string, unknown>[]).map((item, order) => ({ ...item, order })) });
const order = z.number();

/** A text in each language. French is required; a missing language falls back to French. */
const text = z.object({ fr: z.string().min(1), ar: z.string().optional(), en: z.string().optional() });
const half = z.array(z.enum(['am', 'pm']));

const specialties = defineCollection({
  loader: list('src/content/specialties.json'),
  schema: ({ image }) =>
    z.object({
      order,
      name: text,
      /** How it reads in the sentence: "Je souhaite voir [un cardiologue]" */
      asked: text,
      summary: text,
      intro: text,
      /** Reasons to consult. Describe, never promise a result. */
      topics: z.array(text).min(3),
      /** How the visit goes, in order */
      visit: z.array(text).min(2),
      bring: z.array(text).min(1),
      photo: image(),
      photoAlt: text,
      /** CSS object-position, to keep the subject in frame */
      focus: z.string().default('50% 50%'),
      /** Name used by search engines: https://schema.org/MedicalSpecialty */
      schema: z.string().optional(),
    }),
});

/** SAMPLE PROFILES: every doctor is invented. Replace before launch. */
const doctors = defineCollection({
  loader: list('src/content/doctors.json'),
  schema: ({ image }) =>
    z.object({
      order,
      sample: z.boolean(),
      name: text,
      specialty: reference('specialties'),
      /** Short, factual line: training or field of practice */
      note: text,
      languages: z.array(z.enum(['ar', 'fr', 'en', 'es', 'zgh'])).min(1),
      /** Consultation half-days: am = morning, pm = afternoon */
      week: z.object({ mon: half, tue: half, wed: half, thu: half, fri: half, sat: half }).partial(),
      /** Optional real portrait, in src/assets/photos */
      photo: image().optional(),
    }),
});

const faq = defineCollection({
  loader: list('src/content/faq.json'),
  schema: z.object({ order, question: text, answer: text }),
});

export const collections = { specialties, doctors, faq };
