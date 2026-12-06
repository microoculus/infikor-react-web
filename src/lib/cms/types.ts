/**
 * INFIKOR CMS API Strongly Typed Definitions
 * Fully aligned with real CMS payloads (HTTP 200) from https://cms.infikor.com
 */

export interface OpenGraph {
  title?: string | null;
  description?: string | null;
  image?: string | null;
  url?: string | null;
  type?: string | null;
  site_name?: string | null;
}

export interface TwitterMetadata {
  card?: string | null;
  title?: string | null;
  description?: string | null;
  image?: string | null;
}

export type StructuredData = Record<string, unknown>;

export interface PageSEO {
  language?: string | null;
  requested_language?: string | null;
  translation_fallback?: boolean;
  title: string;
  description?: string | null;
  canonical?: string | null;
  robots?: string | { directives?: string; index?: boolean; follow?: boolean } | null;
  indexable?: boolean;
  image?: string | null;
  open_graph?: OpenGraph | null;
  twitter?: TwitterMetadata | null;
  hreflang?: Record<string, string> | unknown[] | null;
  structured_data?: StructuredData[] | null;
  verification_token?: string | null;
  analytics_id?: string | null;
  keywords?: string | null;
  verification?: {
    search_console?: string | null;
    analytics_id?: string | null;
  } | null;
}

export interface Subsidiary {
  id: number;
  name: string;
  code?: string | null;
  slug?: string | null;
  project_code?: string | null;
  domain?: string | null;
  default_language?: string | null;
  languages?: string[] | null;
  media?: {
    logo_url: string | null;
    banner_url: string | null;
    gallery: string[];
  } | null;
  contact?: {
    email: string | null;
    phone: string | null;
    address: string | null;
  } | null;
  social_links?: Record<string, string> | null;
}

export interface PageType {
  id: number;
  name: string;
  code: string;
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  description?: string | null;
  keywords?: string | null;
  page_type?: PageType | null;
  published_at?: string | null;
}

export type ContentElementType =
  | 'text'
  | 'textarea'
  | 'heading'
  | 'url'
  | 'image'
  | 'json'
  | 'repeater'
  | 'boolean'
  | string;

export interface ContentElement<T = unknown> {
  name: string;
  type: ContentElementType;
  value: T | null;
  label: string | null;
}

export type RepeaterElement = Record<string, unknown> | string | number | boolean;

export interface PageSection {
  id: number;
  type: string;
  name: string;
  order: number;
  content_elements: ContentElement[];
}

export interface PostAuthor {
  id?: number | null;
  name: string;
}

export interface Post {
  id: number;
  type?: string | null;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  featured?: boolean | null;
  featured_image_url: string | null;
  embedded_video_url?: string | null;
  category?: string | null;
  tags?: string[] | null;
  seo?: PageSEO | null;
  author?: PostAuthor | null;
  published_at: string;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface PaginationMeta {
  current_page?: number;
  from?: number | null;
  last_page?: number;
  per_page?: number;
  to?: number | null;
  total?: number;
}

export interface ResponseMeta {
  requested_language?: string;
  content_language?: string;
  is_fallback?: boolean;
  text_direction?: 'ltr' | 'rtl';
  pagination?: PaginationMeta;
}

export interface CMSResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: ResponseMeta;
}

export interface PagePayload {
  subsidiary: {
    id: number;
    name: string;
    code: string;
  };
  page: Page;
  seo: PageSEO;
  sections: PageSection[];
}

export interface SubsidiaryRecord {
  id: number;
  name: string;
  slug: string;
  domain?: string | null;
  logo_url?: string | null;
  detail_url?: string | null;
  description?: string | null;
  category?: string | null;
  country?: string | null;
  [key: string]: unknown;
}

export interface SubsidiaryDirectoryConfig {
  route?: string;
  path?: string;
  authentication?: string;
  exclude_subsidiary_id?: number;
  fields?: string[];
  detail_url_pattern?: string;
  read_more_label?: string;
  [key: string]: unknown;
}

export interface SubsidiaryAdapterResponse {
  status: 'pending_specification' | 'success' | 'empty' | 'error' | 'unauthorized';
  data: SubsidiaryRecord[];
  total: number;
  message: string;
  endpoint: string;
  authentication: string;
}

