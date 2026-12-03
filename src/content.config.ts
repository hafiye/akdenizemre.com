import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "Unheard Of": each post is a Markdown file in src/content/unheard-of/.
// The file name becomes the URL: my-post.md -> /unheard-of/my-post/
// Set draft: true to keep a post off the site while you're writing it.
const unheardOf = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/unheard-of' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Optional: the project the post is about, shown under the title.
      project: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { 'unheard-of': unheardOf };
