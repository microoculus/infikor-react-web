import 'server-only';
import { cmsGet } from './client';
import {
  createApiResponseSchema,
  SubsidiarySchema,
  PageSEOSchema,
  PagePayloadSchema,
  PostSchema,
} from './schemas';
import type {
  Subsidiary,
  PageSEO,
  PagePayload,
  Post,
  CMSResponse,
} from './types';
import { CMS_FIXTURES, type CmsFixtureKey } from './fixtures';
import { convertContentJsonToSections } from './normalizer';
import { DEFAULT_LOCALE, type SupportedLocale } from '@/config/constants';
import { z } from 'zod';

export interface ServiceResult<T> {
  data: T | null;
  error: string | null;
  source: 'network' | 'fixture' | 'none';
  status: 'ok' | 'error' | 'not_found' | 'unavailable';
  meta?: any;
}

/**
 * Fetch root subsidiary details
 * Endpoint: GET /api/v1/subsidiary/{CODE}
 */
export async function getSubsidiary(): Promise<ServiceResult<Subsidiary>> {
  try {
    const raw = await cmsGet<CMSResponse<unknown>>('', {
      tags: ['cms-subsidiary'],
      revalidate: 3600,
    });

    const parsed = createApiResponseSchema(
      z.object({ subsidiary: SubsidiarySchema }).passthrough()
    ).safeParse(raw);

    if (!parsed.success) {
      console.warn('[CMS Service] getSubsidiary validation warning:', parsed.error.format());
      const sub = (raw?.data as { subsidiary?: Subsidiary })?.subsidiary;
      if (sub && typeof sub === 'object' && sub.id) {
        return { data: sub as Subsidiary, meta: (raw as any)?.meta || null, error: null, source: 'network', status: 'ok' };
      }
    } else {
      return {
        data: parsed.data.data.subsidiary as Subsidiary,
        meta: parsed.data.meta || (raw as any)?.meta || null,
        error: null,
        source: 'network',
        status: 'ok',
      };
    }
  } catch (err) {
    console.warn('[CMS Service] getSubsidiary network request failed. Utilizing verified fixture fallback.');
  }

  // Graceful fallback to verified fixture
  const fixtureData = CMS_FIXTURES.subsidiary.data.subsidiary as Subsidiary;
  return {
    data: fixtureData,
    meta: (CMS_FIXTURES.subsidiary as any).meta || null,
    error: null,
    source: 'fixture',
    status: 'ok',
  };
}

/**
 * Fetch a specific CMS page by slug and locale
 * Endpoint: GET /api/v1/subsidiary/{CODE}/pages/{slug}?lang={locale}
 */
export async function getPage(
  slug: string,
  locale: SupportedLocale = DEFAULT_LOCALE
): Promise<ServiceResult<PagePayload>> {
  try {
    const raw = await cmsGet<CMSResponse<unknown>>(`/pages/${slug}`, {
      params: { lang: locale },
      tags: [`cms-page-${slug}-${locale}`],
      revalidate: 3600,
    });

    const parsed = createApiResponseSchema(PagePayloadSchema).safeParse(raw);

    let networkPage: PagePayload | null = null;
    let networkMeta: any = (raw as any)?.meta || null;

    if (!parsed.success) {
      console.warn(`[CMS Service] getPage(${slug}) schema warning:`, parsed.error.format());
      if (raw?.data && typeof raw.data === 'object' && 'sections' in raw.data) {
        networkPage = raw.data as PagePayload;
      }
    } else {
      networkPage = parsed.data.data as PagePayload;
      networkMeta = parsed.data.meta || networkMeta;
    }

    if (networkPage) {
      // Support CMS responses that return structured sections inside `content_json.page.sections`
      if (!Array.isArray(networkPage.sections) || networkPage.sections.length === 0) {
        const contentJsonSections = convertContentJsonToSections(
          (networkPage as { content_json?: unknown }).content_json
        );
        if (contentJsonSections.length > 0) {
          networkPage = {
            ...networkPage,
            sections: contentJsonSections,
          };
        }
      }

      // Guard against CMS returning an empty sections array (prevents blank page between header and footer)
      if (!Array.isArray(networkPage.sections) || networkPage.sections.length === 0) {
        if (slug in CMS_FIXTURES.pages) {
          console.warn(`[CMS Service] getPage(${slug}, ${locale}) returned 0 sections from network. Utilizing verified fixture fallback.`);
          const fixture = CMS_FIXTURES.pages[slug as CmsFixtureKey];
          return {
            data: fixture.data as PagePayload,
            meta: (fixture as any).meta || networkMeta,
            error: null,
            source: 'fixture',
            status: 'ok',
          };
        }
      }

      return {
        data: networkPage,
        meta: networkMeta,
        error: null,
        source: 'network',
        status: 'ok',
      };
    }
  } catch (err) {
    console.warn(`[CMS Service] getPage(${slug}, ${locale}) network request failed. Checking verified fixtures.`);
  }

  // Check verified fixtures
  if (slug in CMS_FIXTURES.pages) {
    const fixture = CMS_FIXTURES.pages[slug as CmsFixtureKey];
    return {
      data: fixture.data as PagePayload,
      meta: (fixture as any).meta || null,
      error: null,
      source: 'fixture',
      status: 'ok',
    };
  }

  return {
    data: null,
    error: `Page '${slug}' was not found in CMS or local fixtures.`,
    source: 'none',
    status: 'not_found',
  };
}

/**
 * Fetch global SEO attributes
 * Endpoint: GET /api/v1/subsidiary/{CODE}/seo?lang={locale}
 */
export async function getSEO(
  locale: SupportedLocale = DEFAULT_LOCALE
): Promise<ServiceResult<PageSEO>> {
  try {
    const raw = await cmsGet<CMSResponse<unknown>>('/seo', {
      params: { lang: locale },
      tags: [`cms-seo-${locale}`],
      revalidate: 3600,
    });

    const parsed = createApiResponseSchema(
      z.object({ seo: PageSEOSchema }).passthrough()
    ).safeParse(raw);

    if (!parsed.success) {
      console.warn('[CMS Service] getSEO schema warning:', parsed.error.format());
      const s = (raw?.data as { seo?: PageSEO })?.seo;
      if (s) {
        return { data: s, error: null, source: 'network', status: 'ok' };
      }
    } else {
      return {
        data: parsed.data.data.seo as PageSEO,
        error: null,
        source: 'network',
        status: 'ok',
      };
    }
  } catch (err) {
    console.warn(`[CMS Service] getSEO(${locale}) network failed. Utilizing verified fixture fallback.`);
  }

  return {
    data: CMS_FIXTURES.seo.data.seo as PageSEO,
    error: null,
    source: 'fixture',
    status: 'ok',
  };
}

/**
 * Fetch published blog & news posts
 * Endpoint: GET /api/v1/subsidiary/{CODE}/posts
 */
export async function getPosts(
  locale: SupportedLocale = DEFAULT_LOCALE
): Promise<ServiceResult<Post[]>> {
  try {
    const raw = await cmsGet<CMSResponse<unknown>>('/posts', {
      params: { lang: locale },
      tags: ['cms-posts'],
      revalidate: 1800,
    });

    const parsed = createApiResponseSchema(z.array(PostSchema)).safeParse(raw);

    if (!parsed.success) {
      console.warn('[CMS Service] getPosts schema warning:', parsed.error.format());
      if (Array.isArray(raw?.data)) {
        return { data: raw.data as Post[], error: null, source: 'network', status: 'ok' };
      }
    } else {
      return {
        data: parsed.data.data as Post[],
        error: null,
        source: 'network',
        status: 'ok',
      };
    }
  } catch (err) {
    console.warn('[CMS Service] getPosts network failed. Utilizing verified fixture fallback.');
  }

  return {
    data: CMS_FIXTURES.posts.data as unknown as Post[],
    error: null,
    source: 'fixture',
    status: 'ok',
  };
}

/**
 * Retrieve a single post by slug from the verified posts collection
 * Designed to switch to a dedicated single-post endpoint if one is added in the future.
 */
export async function getPostBySlug(
  slug: string,
  locale: SupportedLocale = DEFAULT_LOCALE
): Promise<ServiceResult<Post>> {
  const postsResult = await getPosts(locale);
  if (!postsResult.data || postsResult.status !== 'ok') {
    return {
      data: null,
      error: postsResult.error || 'Unable to retrieve posts collection.',
      source: postsResult.source,
      status: 'error',
    };
  }

  const post = postsResult.data.find((p) => p.slug === slug);
  if (!post) {
    return {
      data: null,
      error: `Post with slug "${slug}" was not found.`,
      source: postsResult.source,
      status: 'not_found',
    };
  }

  return {
    data: post,
    error: null,
    source: postsResult.source,
    status: 'ok',
  };
}

