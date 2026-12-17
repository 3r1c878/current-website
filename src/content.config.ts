import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files starting with an underscore (such as _template.md) are ignored.
const pattern = '**/[^_]*.md';

const base = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern }),
  schema: base.extend({
    /** Shown as "Built with", for example [C++, CMake]. */
    tech: z.array(z.string()).default([]),
    repo: z.url().optional(),
    demo: z.url().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern }),
  schema: base,
});

/** Short announcements. They appear in the homepage feed and have no page of their own. */
const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern }),
  schema: base.extend({ link: z.string().optional() }),
});

export const collections = { projects, writing, news };
