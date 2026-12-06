import { z } from 'zod';

export const OpenGraphSchema = z.object({
  title: z.string().nullish(),
  description: z.string().nullish(),
  image: z.string().nullish(),
  url: z.string().nullish(),
  type: z.string().nullish(),
  site_name: z.string().nullish(),
}).passthrough().nullish();

export const TwitterMetadataSchema = z.object({
  card: z.string().nullish(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  image: z.string().nullish(),
}).passthrough().nullish();

export const PageSEOSchema = z.object({
  language: z.string().nullish(),
  requested_language: z.string().nullish(),
  translation_fallback: z.boolean().nullish(),
  title: z.string().default('INFIKOR'),
  description: z.string().nullish().default(''),
  canonical: z.string().nullish(),
  robots: z.union([
    z.string(),
    z.object({
      directives: z.string().nullish(),
      index: z.boolean().nullish(),
      follow: z.boolean().nullish(),
      noarchive: z.boolean().nullish(),
      nosnippet: z.boolean().nullish(),
      noimageindex: z.boolean().nullish(),
    }),
  ]).nullish(),
  indexable: z.boolean().nullish(),
  image: z.string().nullish(),
  open_graph: OpenGraphSchema,
  twitter: TwitterMetadataSchema,
  hreflang: z.union([z.record(z.string(), z.string()), z.array(z.unknown())]).nullish(),
  structured_data: z.array(z.record(z.string(), z.unknown())).nullish(),
  verification_token: z.string().nullish(),
  analytics_id: z.string().nullish(),
  keywords: z.string().nullish(),
  verification: z.object({
    search_console: z.string().nullish(),
    analytics_id: z.string().nullish(),
  }).nullish(),
}).passthrough();

export const SubsidiarySchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string().nullish(),
  slug: z.string().nullish(),
  project_code: z.string().nullish(),
  domain: z.string().nullish(),
  default_language: z.string().nullish(),
  languages: z.array(z.string()).nullish(),
  media: z.object({
    logo_url: z.string().nullish(),
    banner_url: z.string().nullish(),
    gallery: z.array(z.string()).default([]),
  }).nullish(),
  contact: z.object({
    email: z.string().nullish(),
    phone: z.string().nullish(),
    address: z.string().nullish(),
  }).nullish(),
  social_links: z.record(z.string(), z.string()).nullish(),
}).passthrough();

export const PageTypeSchema = z.object({
  id: z.number(),
  name: z.string(),
  code: z.string(),
}).passthrough();

export const PageSchema = z.object({
  id: z.number(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string().nullish(),
  content: z.string().nullish().default(''),
  description: z.string().nullish(),
  keywords: z.string().nullish(),
  page_type: PageTypeSchema.nullish(),
  published_at: z.string().nullish(),
}).passthrough();

export const ContentElementSchema = z.object({
  name: z.string(),
  type: z.string(),
  value: z.unknown().nullish(),
  label: z.string().nullish(),
}).passthrough();

export const PageSectionSchema = z.object({
  id: z.number(),
  type: z.string(),
  name: z.string(),
  order: z.number(),
  content_elements: z.array(ContentElementSchema).default([]),
}).passthrough();

export const PagePayloadSchema = z.object({
  subsidiary: z.object({
    id: z.number(),
    name: z.string(),
    code: z.string(),
  }).passthrough(),
  page: PageSchema,
  seo: PageSEOSchema,
  sections: z.array(PageSectionSchema).default([]),
}).passthrough();

export const PostAuthorSchema = z.object({
  id: z.number().nullish(),
  name: z.string(),
}).passthrough();

export const PostSEOSchema = z.object({
  title: z.string().nullish(),
  description: z.string().nullish(),
  keywords: z.string().nullish(),
  canonical: z.string().nullish(),
  image: z.string().nullish(),
}).passthrough();

export const PostSchema = z.object({
  id: z.number(),
  type: z.string().nullish(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string().nullish(),
  content: z.string().default(''),
  featured: z.boolean().nullish(),
  featured_image_url: z.string().nullish(),
  embedded_video_url: z.string().nullish(),
  category: z.string().nullish(),
  tags: z.array(z.string()).nullish(),
  seo: z.union([PageSEOSchema, PostSEOSchema]).nullish(),
  author: PostAuthorSchema.nullish(),
  published_at: z.string(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),
}).passthrough();

export const ResponseMetaSchema = z.object({
  requested_language: z.string().nullish(),
  content_language: z.string().nullish(),
  is_fallback: z.boolean().nullish(),
  text_direction: z.enum(['ltr', 'rtl']).nullish(),
  pagination: z.object({
    current_page: z.number().nullish(),
    from: z.number().nullish(),
    last_page: z.number().nullish(),
    per_page: z.number().nullish(),
    to: z.number().nullish(),
    total: z.number().nullish(),
  }).nullish(),
}).passthrough().nullish();

export function createApiResponseSchema<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({
    success: z.boolean().default(true),
    message: z.string().nullish(),
    data: dataSchema,
    meta: ResponseMetaSchema,
  }).passthrough();
}
