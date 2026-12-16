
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

const program = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/program',
  }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'Rutin',
      'Event',
      'Pendidikan',
      'Sosial',
    ]),
    description: z.string(),
    image: z.string(),
    time: z.string(),
    schedule: z.string(),
    location: z.string(),
    instructor: z.string().optional(),
    documentationUrl: z.string().url().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = {
  artikel,
  program,
};
