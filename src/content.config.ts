import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Short expository notes. Write one as src/content/notes/<slug>.md.
// Math: $inline$ and $$display$$, rendered with KaTeX at build time.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // Drafts are not built or listed.
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
