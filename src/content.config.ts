import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    type: z.string(),
    // Two sentences: what was built, then the outcome.
    card: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).min(1).max(5),
    role: z.string().default('Developer'),
    timeline: z.string(),
    stack: z.array(z.string()),
    links: z
      .array(z.object({ label: z.string(), href: z.url() }))
      .default([]),
  }),
});

export const collections = { projects };
