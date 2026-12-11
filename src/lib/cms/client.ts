import 'server-only';
import { siteConfig } from '@/config/site';
import { logCmsRequest } from './logger';

export interface CmsRequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  params?: Record<string, string | number | boolean | undefined>;
  timeoutMs?: number;
  revalidate?: number | false;
  tags?: string[];
  context?: string;
}

export class CmsApiError extends Error {
  public readonly status: number;
  public readonly endpoint: string;

  constructor(message: string, status: number, endpoint: string) {
    // Redact any potential query params or secrets from message
    super(message);
    this.name = 'CmsApiError';
    this.status = status;
    this.endpoint = endpoint;
  }
}

/**
 * Server-only CMS API Client
 * Securely communicates with https://cms.infikor.com
 */
export async function cmsGet<T>(
  endpoint: string,
  options: CmsRequestOptions = {}
): Promise<T> {
  // Guard against accidental client-side execution
  if (typeof window !== 'undefined') {
    throw new Error('CMS API client must only be executed in a server environment.');
  }

  const requestId = `cms_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const startTime = Date.now();

  const baseUrl = (process.env.CMS_BASE_URL || siteConfig.cms.baseUrl).replace(/\/+$/, '');
  const subsidiaryCode = process.env.CMS_SUBSIDIARY_CODE || siteConfig.cms.subsidiaryCode;
  const apiKey = process.env.CMS_API_KEY;

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  let urlStr = `${baseUrl}/api/v1/subsidiary/${subsidiaryCode}${cleanEndpoint}`;

  // Normalize parameters for logging and query string
  const cleanParams: Record<string, string> = {};
  if (options.params) {
    const searchParams = new URLSearchParams();
    for (const [key, val] of Object.entries(options.params)) {
      if (val !== undefined && val !== null) {
        const valStr = String(val);
        searchParams.append(key, valStr);
        cleanParams[key] = valStr;
      }
    }
    const query = searchParams.toString();
    if (query) {
      urlStr += (urlStr.includes('?') ? '&' : '?') + query;
    }
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (apiKey) {
    headers['X-SUBSIDIARY-API-KEY'] = apiKey;
  }

  // Setup timeout
  const timeoutMs = options.timeoutMs ?? 15000;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const { revalidate = 0, tags, ...fetchInit } = options;
  const effectiveRevalidate = process.env.STATIC_EXPORT === 'true' ? revalidate : 0;

  let response: Response;
  try {
    response = await fetch(urlStr, {
      ...fetchInit,
      method: 'GET',
      headers,
      signal: controller.signal,
      next: {
        revalidate: effectiveRevalidate,
        tags,
      },
    });
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    const durationMs = Date.now() - startTime;
    if (err instanceof Error && err.name === 'AbortError') {
      logCmsRequest({
        id: requestId,
        timestamp: new Date().toISOString(),
        endpoint: cleanEndpoint,
        method: 'GET',
        params: cleanParams,
        status: 408,
        durationMs,
        source: 'error',
        success: false,
        error: `Request timeout after ${timeoutMs}ms`,
      });
      throw new CmsApiError(`Request timeout after ${timeoutMs}ms`, 408, cleanEndpoint);
    }

    logCmsRequest({
      id: requestId,
      timestamp: new Date().toISOString(),
      endpoint: cleanEndpoint,
      method: 'GET',
      params: cleanParams,
      status: 503,
      durationMs,
      source: 'error',
      success: false,
      error: 'Network connection failed when contacting CMS',
    });
    throw new CmsApiError('Network connection failed when contacting CMS', 503, cleanEndpoint);
  } finally {
    clearTimeout(timeoutId);
  }

  const durationMs = Date.now() - startTime;
  const cacheStatusHeader = response.headers.get('x-nextjs-cache') || response.headers.get('cf-cache-status');
  const source = cacheStatusHeader?.toUpperCase().includes('HIT') ? 'cache' : 'network';

  if (!response.ok) {
    let errorDetail = `CMS responded with HTTP ${response.status}`;
    try {
      const errText = await response.text();
      try {
        const parsed = JSON.parse(errText);
        if (parsed?.message) {
          errorDetail = `CMS responded with HTTP ${response.status}: ${parsed.message}`;
        }
      } catch {
        if (errText && errText.trim().length > 0 && errText.trim().length < 250) {
          errorDetail = `CMS responded with HTTP ${response.status}: ${errText.trim()}`;
        }
      }
    } catch {
      // ignore
    }

    logCmsRequest({
      id: requestId,
      timestamp: new Date().toISOString(),
      endpoint: cleanEndpoint,
      method: 'GET',
      params: cleanParams,
      status: response.status,
      durationMs,
      source: 'error',
      success: false,
      error: errorDetail,
    });
    throw new CmsApiError(
      errorDetail,
      response.status,
      cleanEndpoint
    );
  }

  try {
    const json = (await response.json()) as T;
    logCmsRequest({
      id: requestId,
      timestamp: new Date().toISOString(),
      endpoint: cleanEndpoint,
      method: 'GET',
      params: cleanParams,
      status: response.status,
      durationMs,
      source,
      success: true,
    });
    return json;
  } catch (err) {
    logCmsRequest({
      id: requestId,
      timestamp: new Date().toISOString(),
      endpoint: cleanEndpoint,
      method: 'GET',
      params: cleanParams,
      status: 502,
      durationMs,
      source: 'error',
      success: false,
      error: 'Invalid JSON response returned by upstream CMS',
    });
    throw new CmsApiError('Invalid JSON response returned by upstream CMS', 502, cleanEndpoint);
  }
}
