import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),
  slug: z.string(),
  url: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  date: z.string(),
  modified: z.string(),
  ogImage: z.string().optional(),
});

export const collections = {
  pages: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/pages' }), schema }),
  posts: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/posts' }), schema }),
};
