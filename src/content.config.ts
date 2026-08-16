import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { shopifyHandles } from '@/lib/shopify-handles'

const pageSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishedAt: z.coerce.date(),
  draft: z.boolean().default(false),
})

const pages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './content/pages' }),
  schema: pageSchema,
})

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './content/posts' }),
  schema: pageSchema,
})

const products = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './content/products' }),
  schema: pageSchema.extend({
    shopifyHandle: z.enum(shopifyHandles),
  }),
})

export const collections = {
  pages,
  posts,
  products,
}
