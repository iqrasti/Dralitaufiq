import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { articleLoader } from './lib/article-loader';
import { z } from 'astro/zod';

const books = defineCollection({
  loader: file('src/data/books.json'),
  schema: ({ image }) =>
    z.object({
      /* A book announced before publication (badge "Coming soon") has no ISBN, listing or page count yet. */
      ean: z.string().nullable(),
      order: z.number(),
      /* One volume of a work in several, each its own book: shown on the spines (library.ts volumeMark). */
      volume: z.number().optional(),
      title: z.string(),
      subtitle: z.string().nullable(),
      titleLatin: z.string().nullable(),
      titleEn: z.string().nullable(),
      language: z.enum(['en', 'ar', 'so']),
      role: z.string(),
      series: z.string().nullable(),
      publisher: z.string().nullable(),
      year: z.number().nullable(),
      badge: z.string().nullable(),
      cover: image(),
      coverWidth: z.number(),
      coverHeight: z.number(),
      description: z.array(z.string()),
      /* Amazon UK listings: one per format (Paperback, Hardcover) or volume. */
      amazon: z.array(z.object({ label: z.string(), url: z.string() })),
      pages: z.number().nullable(),
      /* The printed book in centimetres, from the Amazon listing: width, height, thickness. */
      size: z.object({ w: z.number(), h: z.number(), t: z.number() }),
      endorsements: z
        .array(z.object({ quote: z.string(), name: z.string(), title: z.string() }))
        .optional(),
    }),
});

/* Articles written in the editor at /keystatic (keystatic.config.ts): one folder each with an
   index.mdoc. Only the ones ticked "Published" are shown (lib/articles.ts). */
const articles = defineCollection({
  loader: articleLoader('src/content/articles'),
  schema: z.object({
    title: z.string(),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    language: z.enum(['en', 'ar', 'so']).default('en'),
    author: z.string(),
    summary: z.string(),
    /* The editor's "Picture" tick and, when ticked, the file and its description. */
    cover: z
      .object({ discriminant: z.boolean(), value: z.object({ src: z.string().nullable(), alt: z.string() }).nullish() })
      .default({ discriminant: false }),
  }),
});

export const collections = { books, articles };
