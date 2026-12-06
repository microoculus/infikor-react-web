import { NextResponse } from 'next/server';
import { getPosts } from '@/lib/cms/services';
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  isValidLocale,
  type SupportedLocale,
} from '@/config/constants';

export const dynamic = 'force-dynamic';

/**
 * Safe Browser-Visible CMS Posts Route Handler
 * 
 * Provides an authorized, sanitized frontend proxy for published posts.
 * - Strictly calls server-side CMS services.
 * - Enforces locale validation (en, fr, de, uk).
 * - Never accepts arbitrary upstream URLs.
 * - Never returns API keys or private headers.
 * 
 * Route: GET /api/cms/posts?lang=en
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawLocale = url.searchParams.get('lang') || DEFAULT_LOCALE;

  if (!isValidLocale(rawLocale)) {
    return NextResponse.json(
      {
        error: `Invalid or unsupported locale: '${rawLocale}'. Supported locales: ${SUPPORTED_LOCALES.join(', ')}`,
      },
      { status: 400 }
    );
  }

  const locale = rawLocale as SupportedLocale;
  const result = await getPosts(locale);

  if (result.status !== 'ok' || !result.data) {
    return NextResponse.json(
      {
        error: result.error || 'Failed to retrieve published posts from CMS service',
      },
      {
        status: 502,
        headers: {
          'X-CMS-Endpoint': '/api/v1/subsidiary/INFIKOR-0FLEV/posts',
          'X-CMS-Source': result.source,
          'X-CMS-Status': '502',
        },
      }
    );
  }

  return NextResponse.json(
    {
      locale,
      count: result.data.length,
      source: result.source,
      posts: result.data,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
        'X-CMS-Endpoint': '/api/v1/subsidiary/INFIKOR-0FLEV/posts',
        'X-CMS-Source': result.source,
        'X-CMS-Status': '200',
      },
    }
  );
}
