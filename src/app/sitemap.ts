import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/config/constants';
import { getPosts } from '@/lib/cms/services';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, '');
  const now = new Date();

  // Core published pages across the website
  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/about-us', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/subsidiaries', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/contact-us', priority: 0.7, changeFrequency: 'monthly' as const },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Generate sitemap items for core routes
  for (const route of routes) {
    const alternatesLanguages: Record<string, string> = {};
    for (const locale of SUPPORTED_LOCALES) {
      alternatesLanguages[locale] = `${baseUrl}/${locale}${route.path}`;
    }
    alternatesLanguages['x-default'] = `${baseUrl}/${DEFAULT_LOCALE}${route.path}`;

    // Add entry for each supported language
    for (const locale of SUPPORTED_LOCALES) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? route.priority : Number((route.priority * 0.9).toFixed(2)),
        alternates: {
          languages: alternatesLanguages,
        },
      });
    }
  }

  // Fetch confirmed published blog posts
  try {
    const postsResult = await getPosts(DEFAULT_LOCALE);
    const posts = postsResult.data || [];

    for (const post of posts) {
      const postDate = post.published_at ? new Date(post.published_at) : now;
      const alternatesLanguages: Record<string, string> = {};

      for (const locale of SUPPORTED_LOCALES) {
        alternatesLanguages[locale] = `${baseUrl}/${locale}/blog/${post.slug}`;
      }
      alternatesLanguages['x-default'] = `${baseUrl}/${DEFAULT_LOCALE}/blog/${post.slug}`;

      for (const locale of SUPPORTED_LOCALES) {
        sitemapEntries.push({
          url: `${baseUrl}/${locale}/blog/${post.slug}`,
          lastModified: postDate,
          changeFrequency: 'monthly',
          priority: locale === DEFAULT_LOCALE ? 0.75 : 0.65,
          alternates: {
            languages: alternatesLanguages,
          },
        });
      }
    }
  } catch (err) {
    console.warn('[Sitemap] Failed to fetch blog posts for sitemap generation:', err);
  }

  return sitemapEntries;
}
