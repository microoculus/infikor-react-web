import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { SUPPORTED_LOCALES } from '@/config/constants';
import { getCmsLogs, getCmsLogStats } from '@/lib/cms/logger';

export const dynamic = 'force-dynamic';

/**
 * Development & Authorized Diagnostics Endpoint
 * Provides visibility into server-side CMS network activity, cache policies,
 * and request logs without exposing sensitive credentials or keys.
 * 
 * Route: GET /api/cms/diagnostics
 */
export async function GET(request: Request) {
  const isProduction = process.env.NODE_ENV === 'production';
  const secret = process.env.DIAGNOSTICS_SECRET;
  const authHeader = request.headers.get('x-diagnostics-token');
  const url = new URL(request.url);
  const tokenParam = url.searchParams.get('token');

  // Protect diagnostics in production
  if (isProduction) {
    const isAuthorized = secret && (authHeader === secret || tokenParam === secret);
    if (!isAuthorized) {
      return NextResponse.json(
        { error: 'Diagnostics facility is disabled in production.' },
        { status: 404 }
      );
    }
  }

  const stats = getCmsLogStats();
  const recentRequests = getCmsLogs(30);

  const availableEndpoints = [
    {
      name: 'Subsidiary Profile',
      path: '/api/v1/subsidiary/{CODE}',
      method: 'GET',
      revalidateSeconds: 3600,
      cacheTag: 'cms-subsidiary',
      description: 'Powers global branding, header logos, contact email/phone, and navigation',
    },
    {
      name: 'Global SEO',
      path: '/api/v1/subsidiary/{CODE}/seo?lang={locale}',
      method: 'GET',
      revalidateSeconds: 3600,
      cacheTag: 'cms-seo-{locale}',
      description: 'Powers dynamic page titles, descriptions, hreflang, and JSON-LD structured data',
    },
    {
      name: 'Page Content (Home, About, Subsidiaries, Contact)',
      path: '/api/v1/subsidiary/{CODE}/pages/{slug}?lang={locale}',
      method: 'GET',
      revalidateSeconds: 3600,
      cacheTag: 'cms-page-{slug}-{locale}',
      description: 'Powers all page sections, copy, repeaters, and layout ordering',
    },
    {
      name: 'Published Posts',
      path: '/api/v1/subsidiary/{CODE}/posts?lang={locale}',
      method: 'GET',
      revalidateSeconds: 1800,
      cacheTag: 'cms-posts',
      description: 'Powers the blog index, latest news teasers, and individual post detail pages',
    },
  ];

  return NextResponse.json(
    {
      service: 'INFIKOR CMS Diagnostics & Network Monitor',
      status: 'operational',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      configuration: {
        cmsBaseUrl: siteConfig.cms.baseUrl,
        subsidiaryCode: siteConfig.cms.subsidiaryCode,
        apiKeyConfigured: Boolean(process.env.CMS_API_KEY),
        supportedLocales: SUPPORTED_LOCALES,
      },
      availableEndpoints,
      requestStats: stats,
      recentRequests,
      networkArchitecture: {
        executionModel: 'Server-Only (Next.js App Router RSC + Route Handlers)',
        browserVisibilityExplanation:
          'CMS requests execute exclusively on the Next.js server runtime (Node.js) via server-only boundaries. Authenticated calls never execute in browser client bundles, which prevents API key leakage and keeps internal CMS infrastructure secure.',
        dataCache: 'Next.js fetch() cache enabled with ISR tags and timed revalidations (1800s - 3600s).',
        staticSiteGeneration: 'All public routes are statically pre-rendered at build time (generateStaticParams).',
      },
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}
