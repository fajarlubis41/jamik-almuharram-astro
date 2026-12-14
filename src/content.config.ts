import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const artikel = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/artikel',
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    description: z.string(),
    image: z.string(),
    author: z.string(),
    published: z.boolean().default(true),
  }),
});

export const collections = { artikel };
