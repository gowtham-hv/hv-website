import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    author: z.string(),
    authorInitials: z.string(),
    date: z.string(),
    category: z.enum(['Clinical AI', 'Product', 'Company', 'Engineering']),
    readTime: z.string(),
    featured: z.boolean().optional().default(false),
    glyph: z.string().optional(),
    coverColor: z.string().optional().default('linear-gradient(135deg, #1F3A0E 0%, #2F5417 100%)'),
  }),
});

const docs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Getting started', 'Scheduling', 'Ambient AI', 'Account & security', 'Administration', 'Billing & plans']),
    order: z.number().default(99),
  }),
});

export const collections = { blog, docs };
