import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Notices and news. One Markdown file per notice, in a folder per language:
 *   src/content/news/en/2027-01-02-my-notice.md
 *   src/content/news/es/2027-01-02-my-notice.md   (same file name = same notice)
 * A language without its own file falls back to the English one.
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { news };
