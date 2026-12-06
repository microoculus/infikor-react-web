import type {
  SubsidiaryRecord,
  SubsidiaryDirectoryConfig,
  SubsidiaryAdapterResponse,
} from './types';

/**
 * Legacy API Gap Integration Adapter
 * Handles endpoints referenced in CMS metadata requiring 'legacy_hmac' authentication:
 *  - /api/subsidiaries
 *  - /api/v1/subsidiaries/1/blogs-news
 * 
 * IMPORTANT:
 * As per specification, X-SUBSIDIARY-API-KEY does not apply to legacy_hmac endpoints.
 * HMAC signing logic must NOT be invented. This adapter isolates authentication
 * from UI components and provides a safe pluggable boundary.
 */

export interface LegacyAdapterResult<T = unknown> {
  status: 'unsupported_auth' | 'pending_specification' | 'configured';
  endpoint: string;
  authentication: 'legacy_hmac';
  data: T | null;
  message: string;
}

export class LegacyHmacAdapter {
  private static readonly REASON =
    'Endpoint requires legacy_hmac authentication. Specification and signing keys are pending from API owner.';

  /**
   * Safely sanitize and validate external domains from CMS data.
   * Only allows valid http:// or https:// URLs, preventing dangerous protocols.
   */
  public static sanitizeDomain(domain: string | null | undefined): string | null {
    if (!domain || typeof domain !== 'string') return null;
    const trimmed = domain.trim();
    if (!trimmed) return null;

    try {
      // Ensure URL has protocol for parser
      const urlToTest = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      const parsed = new URL(urlToTest);

      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Safely formats detail URL pattern without arbitrary input execution
   */
  public static formatDetailUrl(
    pattern: string | undefined,
    slug: string
  ): string {
    const safeSlug = encodeURIComponent(slug.trim());
    if (!pattern || typeof pattern !== 'string') {
      return `https://infikor.com/${safeSlug}.html`;
    }
    return pattern.replace('{slug}', safeSlug);
  }

  /**
   * Safely validates and normalizes a single raw subsidiary record
   */
  public static normalizeSubsidiaryRecord(
    raw: unknown,
    detailUrlPattern?: string
  ): SubsidiaryRecord | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return null;
    }

    const obj = raw as Record<string, unknown>;
    const id = Number(obj.id);
    const name = typeof obj.name === 'string' ? obj.name.trim() : '';
    const slug = typeof obj.slug === 'string' ? obj.slug.trim() : '';

    if (!id || !name || !slug) {
      return null;
    }

    const domain = this.sanitizeDomain(typeof obj.domain === 'string' ? obj.domain : null);
    const logoUrl =
      typeof obj.logo_url === 'string' && obj.logo_url.trim() !== ''
        ? obj.logo_url.trim()
        : null;

    const detailUrl = this.formatDetailUrl(detailUrlPattern, slug);

    return {
      id,
      name,
      slug,
      domain,
      logo_url: logoUrl,
      detail_url: detailUrl,
      description: typeof obj.description === 'string' ? obj.description.trim() : null,
      category: typeof obj.category === 'string' ? obj.category.trim() : null,
      country: typeof obj.country === 'string' ? obj.country.trim() : null,
    };
  }

  /**
   * Normalizes a collection of raw subsidiary records
   */
  public static normalizeSubsidiaryList(
    rawList: unknown[],
    detailUrlPattern?: string,
    excludeId?: number
  ): SubsidiaryRecord[] {
    if (!Array.isArray(rawList)) return [];

    return rawList
      .map((item) => this.normalizeSubsidiaryRecord(item, detailUrlPattern))
      .filter((rec): rec is SubsidiaryRecord => rec !== null && rec.id !== excludeId);
  }

  /**
   * Primary directory adapter method.
   * Isolated from UI components: when the HMAC signing spec is provided,
   * actual network call can be integrated here without changing any UI component.
   */
  public static async getSubsidiaryDirectory(
    config?: SubsidiaryDirectoryConfig
  ): Promise<SubsidiaryAdapterResponse> {
    const endpoint = config?.path || '/api/subsidiaries';
    const authType = config?.authentication || 'legacy_hmac';

    console.info(
      `[LegacyHmacAdapter] Querying subsidiary directory: endpoint="${endpoint}", auth="${authType}".`
    );

    // Controlled isolated state: authentication spec is pending from API owner
    return {
      status: 'pending_specification',
      data: [],
      total: 0,
      message: this.REASON,
      endpoint,
      authentication: authType,
    };
  }

  /**
   * Adapter for /api/subsidiaries
   */
  public static async getSubsidiaries(): Promise<LegacyAdapterResult<never[]>> {
    console.info(
      "[LegacyHmacAdapter] Access to '/api/subsidiaries' halted: authentication requires legacy_hmac."
    );
    return {
      status: 'pending_specification',
      endpoint: '/api/subsidiaries',
      authentication: 'legacy_hmac',
      data: null,
      message: this.REASON,
    };
  }

  /**
   * Adapter for /api/v1/subsidiaries/1/blogs-news
   */
  public static async getBlogNews(): Promise<LegacyAdapterResult<never[]>> {
    console.info(
      "[LegacyHmacAdapter] Access to '/api/v1/subsidiaries/1/blogs-news' halted: authentication requires legacy_hmac."
    );
    return {
      status: 'pending_specification',
      endpoint: '/api/v1/subsidiaries/1/blogs-news',
      authentication: 'legacy_hmac',
      data: null,
      message: this.REASON,
    };
  }
}
