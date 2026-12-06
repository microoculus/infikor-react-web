import type { Metadata } from 'next';
import type { PageSEO } from '@/types/cms';
import { siteConfig } from '@/config/site';
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  type SupportedLocale,
} from '@/config/constants';

interface ConstructMetadataOptions {
  subpath?: string;
  keywords?: string | null;
  type?: 'website' | 'article';
  publishedTime?: string;
}

export function constructMetadata(
  seo?: PageSEO | null,
  fallbackTitle?: string,
  options?: ConstructMetadataOptions
): Metadata {
  const title =
    (seo?.title && seo.title.trim() !== '' ? seo.title : null) ||
    fallbackTitle ||
    siteConfig.name;

  const description =
    (seo?.description && seo.description.trim() !== '' ? seo.description : null) ||
    siteConfig.description;

  // Respect CMS indexable flag and robots directives
  let robots =
    typeof seo?.robots === 'string'
      ? seo.robots
      : seo?.robots?.directives || 'index, follow';

  if (seo?.indexable === false) {
    robots = 'noindex, nofollow';
  }

  // Build canonical URL: self-referential canonical URL for the localized path
  const subpath = options?.subpath || '';
  const canonicalUrl = subpath
    ? `${siteConfig.url}${subpath}`
    : seo?.canonical || siteConfig.url;

  // Build hreflang alternates for all supported locales + x-default
  const hreflangLanguages: Record<string, string> = {};
  const cleanPath = subpath.replace(/^\/[a-z]{2}/, '');

  for (const loc of SUPPORTED_LOCALES) {
    hreflangLanguages[loc] = `${siteConfig.url}/${loc}${cleanPath}`;
  }
  hreflangLanguages['x-default'] = `${siteConfig.url}/${DEFAULT_LOCALE}${cleanPath}`;

  // If CMS provides specific verified hreflang mappings, overlay them
  if (seo?.hreflang && typeof seo.hreflang === 'object' && !Array.isArray(seo.hreflang)) {
    const cmsHreflang = seo.hreflang as Record<string, string>;
    for (const [lang, url] of Object.entries(cmsHreflang)) {
      if (url && typeof url === 'string') {
        hreflangLanguages[lang] = url;
      }
    }
  }

  const keywords =
    seo?.keywords || options?.keywords || 'healthcare investment, pharmaceuticals, INFIKOR, holding group, Dubai';

  return {
    title: {
      default: title,
      template: `%s | ${siteConfig.shortName}`,
    },
    description,
    keywords: keywords.split(',').map((k) => k.trim()),
    robots,
    alternates: {
      canonical: canonicalUrl,
      languages: hreflangLanguages,
    },
    openGraph: {
      title: seo?.open_graph?.title || title,
      description: seo?.open_graph?.description || description,
      url: seo?.open_graph?.url || canonicalUrl,
      siteName: seo?.open_graph?.site_name || siteConfig.name,
      type: options?.type || 'website',
      images: seo?.open_graph?.image ? [{ url: seo.open_graph.image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitter?.title || title,
      description: seo?.twitter?.description || description,
      images: seo?.twitter?.image ? [seo.twitter.image] : undefined,
    },
  };
}
