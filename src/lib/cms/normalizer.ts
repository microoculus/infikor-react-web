import type { PageSection, ContentElement, RepeaterElement } from './types';

/**
 * Safely retrieve a raw ContentElement from a PageSection by name
 */
export function getSectionElement(
  section: PageSection | null | undefined,
  elementName: string
): ContentElement | null {
  if (!section || !Array.isArray(section.content_elements)) {
    return null;
  }
  return section.content_elements.find((el) => el.name === elementName) || null;
}

/**
 * Safely retrieve the untyped value of a content element by name
 */
export function getSectionValue<T = unknown>(
  section: PageSection | null | undefined,
  elementName: string,
  fallback: T | null = null
): T | null {
  const el = getSectionElement(section, elementName);
  if (!el || el.value === null || el.value === undefined) {
    return fallback;
  }
  return el.value as T;
}

/**
 * Safely retrieve a string/text value from a section element
 */
export function getTextValue(
  section: PageSection | null | undefined,
  elementName: string,
  fallback = ''
): string {
  const val = getSectionValue<unknown>(section, elementName);
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  return fallback;
}

/**
 * Safely retrieve a heading value from a section element
 */
export function getHeadingValue(
  section: PageSection | null | undefined,
  elementName: string,
  fallback = ''
): string {
  return getTextValue(section, elementName, fallback);
}

/**
 * Safely retrieve a URL string from a section element
 */
export function getUrlValue(
  section: PageSection | null | undefined,
  elementName: string,
  fallback = ''
): string {
  const val = getSectionValue<unknown>(section, elementName);
  if (typeof val === 'string' && val.trim() !== '') return val.trim();
  return fallback;
}

function resolveMediaUrlString(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://cms.infikor.com') || trimmed.startsWith('http://infikor.com')) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/storage/') || trimmed.startsWith('storage/')) {
    const base = (process.env.CMS_BASE_URL || 'https://cms.infikor.com').replace(/\/+$/, '');
    return `${base}/${trimmed.replace(/^\/+/, '')}`;
  }
  return trimmed;
}

function extractMediaUrl(val: unknown): string | null {
  if (typeof val === 'string') {
    const resolved = resolveMediaUrlString(val);
    return resolved || null;
  }
  if (val && typeof val === 'object') {
    const record = val as Record<string, unknown>;
    const candidateKeys = ['url', 'media_url', 'file_url', 'src', 'path'];
    for (const key of candidateKeys) {
      const candidate = record[key];
      if (typeof candidate === 'string' && candidate.trim() !== '') {
        const resolved = resolveMediaUrlString(candidate);
        if (resolved) return resolved;
      }
    }
  }
  return null;
}

/**
 * Safely retrieve an image value (url or media metadata) from a section element
 */
export function getImageValue(
  section: PageSection | null | undefined,
  elementName: string,
  fallback: string | null = null
): string | null {
  const val = getSectionValue<unknown>(section, elementName);
  return extractMediaUrl(val) ?? fallback;
}

/**
 * Safely retrieve a video/media value (url or media metadata) from a section element
 */
export function getVideoValue(
  section: PageSection | null | undefined,
  elementName: string,
  fallback: string | null = null
): string | null {
  const val = getSectionValue<unknown>(section, elementName);
  return extractMediaUrl(val) ?? fallback;
}

/**
 * Safely retrieve a repeater array of items from a section element
 */
export function getRepeaterValue<T = RepeaterElement>(
  section: PageSection | null | undefined,
  elementName: string,
  fallback: T[] = []
): T[] {
  const val = getSectionValue<unknown>(section, elementName);
  if (Array.isArray(val)) {
    return val as T[];
  }
  return fallback;
}

/**
 * Safely retrieve a structured JSON object or record from a section element
 */
export function getJsonValue<T extends Record<string, unknown> = Record<string, unknown>>(
  section: PageSection | null | undefined,
  elementName: string,
  fallback: T | null = null
): T | null {
  const val = getSectionValue<unknown>(section, elementName);
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return val as T;
  }
  return fallback;
}

const CANONICAL_BLOG_SLUG_IMAGES: Record<string, string> = {
  'skypharma-ukraine-cycle-meeting-driving-growth-and-global-impact': '/img/blog-4.jpg',
  'infikor-group-to-launch-skynity-pharma-in-kuala-lumpur': '/img/blog-2.jpg',
  'who-endorses-fda-approval-of-lenacapavir-yeztugo': '/img/blog-3.jpg',
  'fda-approves-qfitlia-for-hemophilia-a-and-b': '/img/blog-1.jpg',
};

const CANONICAL_BLOG_ID_IMAGES: Record<number, string> = {
  1: '/img/blog-4.jpg',
  2: '/img/blog-2.jpg',
  3: '/img/blog-3.jpg',
  4: '/img/blog-1.jpg',
};

/**
 * Resolve the image for a blog post:
 * 1. CMS API featured_image_url if present
 * 2. Canonical slug mapping matching already-ui
 * 3. Canonical ID mapping
 * 4. Fallback image
 */
export function getPostImage(post: {
  id?: number | null;
  slug?: string | null;
  featured_image_url?: string | null;
} | null | undefined): string {
  if (!post) return '/img/blog-4.jpg';

  if (post.featured_image_url && typeof post.featured_image_url === 'string' && post.featured_image_url.trim() !== '') {
    return resolveMediaUrlString(post.featured_image_url);
  }

  if (post.slug && CANONICAL_BLOG_SLUG_IMAGES[post.slug]) {
    return CANONICAL_BLOG_SLUG_IMAGES[post.slug];
  }

  if (typeof post.id === 'number' && CANONICAL_BLOG_ID_IMAGES[post.id]) {
    return CANONICAL_BLOG_ID_IMAGES[post.id];
  }

  return '/img/blog-4.jpg';
}

export interface NormalizedSection {
  id: number;
  type: string;
  name: string;
  order: number;
  elements: Record<string, unknown>;
  raw: PageSection;
}

/**
 * Normalizes a PageSection into an accessible dictionary while preserving raw CMS structures
 */
export function normalizeSection(section: PageSection): NormalizedSection {
  const elementsDict: Record<string, unknown> = {};

  if (Array.isArray(section.content_elements)) {
    for (const el of section.content_elements) {
      elementsDict[el.name] = el.value;
    }
  }

  return {
    id: section.id,
    type: section.type,
    name: section.name,
    order: section.order,
    elements: elementsDict,
    raw: section,
  };
}

/**
 * Normalizes an array of PageSections indexed by order and by section_key if present
 */
export function normalizeSections(sections: PageSection[]): {
  ordered: NormalizedSection[];
  byKey: Record<string, NormalizedSection>;
  byType: Record<string, NormalizedSection[]>;
} {
  const ordered = [...sections]
    .sort((a, b) => a.order - b.order)
    .map(normalizeSection);

  const byKey: Record<string, NormalizedSection> = {};
  const byType: Record<string, NormalizedSection[]> = {};

  for (const norm of ordered) {
    const key = norm.elements.section_key;
    if (typeof key === 'string' && key) {
      byKey[key] = norm;

      // Also index by normalized key and canonical base keys to support dynamic CMS keys (e.g. "leadership TVM")
      const normalizedKey = key.toLowerCase().replace(/[^a-z0-9_]/g, '_');
      byKey[normalizedKey] = norm;
      if (normalizedKey.includes('leadership') || normalizedKey.includes('leader')) {
        byKey['leadership'] = norm;
      }
      if (normalizedKey.includes('about_intro') || normalizedKey.includes('who_we_are')) {
        byKey['about_intro'] = norm;
      }
      if (normalizedKey.includes('mission_vision') || (normalizedKey.includes('mission') && normalizedKey.includes('vision'))) {
        byKey['mission_vision'] = norm;
      }
      if (normalizedKey.includes('company_values') || normalizedKey.includes('value')) {
        byKey['company_values'] = norm;
      }
    }

    // Also index by content element heuristics
    if (norm.elements.leaders) {
      byKey['leadership'] = norm;
    }

    if (!byType[norm.type]) {
      byType[norm.type] = [];
    }
    byType[norm.type].push(norm);
  }

  return {
    ordered,
    byKey,
    byType,
  };
}

interface ContentJsonAttribute {
  key: string;
  type: string;
  value: unknown;
  translatable?: boolean;
}

interface ContentJsonSection {
  title?: string;
  attributes?: ContentJsonAttribute[];
}

function normalizeContentJsonRepeaterItem(rawItem: unknown): Record<string, unknown> {
  if (!rawItem || typeof rawItem !== 'object') {
    return {};
  }
  const itemObj = rawItem as Record<string, unknown>;
  const attrs = Array.isArray(itemObj.attributes)
    ? (itemObj.attributes as ContentJsonAttribute[])
    : null;

  if (!attrs) {
    return itemObj;
  }

  const flat: Record<string, unknown> = {};
  for (const attr of attrs) {
    if (attr && typeof attr.key === 'string') {
      flat[attr.key] = attr.value;
    }
  }

  // Normalize stat items: { number: "125+", label: "Products" } -> { value: 125, suffix: "+", label }
  if ('number' in flat && !('value' in flat)) {
    const rawNum = String(flat.number ?? '').trim();
    const numericMatch = rawNum.match(/^(\d+)(.*)$/);
    if (numericMatch) {
      flat.value = parseInt(numericMatch[1], 10);
      if (numericMatch[2]) {
        flat.suffix = numericMatch[2];
      }
    } else {
      flat.value = rawNum;
    }
  }

  // Normalize benefit/advantage items: { title, description } -> also expose heading
  if ('title' in flat && !('heading' in flat)) {
    flat.heading = flat.title;
  }

  return flat;
}

function buildContentElements(
  entries: Array<{ name: string; type: string; value: unknown }>
): ContentElement[] {
  return entries.map((entry) => ({
    name: entry.name,
    type: entry.type,
    value: entry.value,
    label: null,
  }));
}

const CONTENT_JSON_SECTION_MAP: Record<string, { sectionKey: string; type: string }> = {
  hero_section: { sectionKey: 'hero_about', type: 'hero' },
  about_section: { sectionKey: 'home_about_us', type: 'about-us' },
  statistics_section: { sectionKey: 'company_statistics', type: 'stats' },
  focus_areas_section: { sectionKey: 'focus_areas', type: 'focus-area' },
  why_infikor_section: { sectionKey: 'why_infikor', type: 'benefits' },
  subsidiaries_section: { sectionKey: 'subsidiaries', type: 'subsidiaries' },
  global_presence_section: { sectionKey: 'global_presence', type: 'global-presence' },
  latest_updates_section: { sectionKey: 'latest_updates', type: 'blog-list' },
  // About Us sections
  banner_section: { sectionKey: 'page_banner', type: 'banner' },
  who_we_are_section: { sectionKey: 'about_intro', type: 'about-us' },
  leadership_section: { sectionKey: 'leadership', type: 'leadership' },
  // Subsidiaries Directory section
  subsidiaries_listing_section: { sectionKey: 'subsidiary_directory', type: 'subsidiary-directory' },
  // Subsidiary Detail Page sections
  company_banner_section: { sectionKey: 'company_banner', type: 'company-banner' },
  company_profile_section: { sectionKey: 'company_profile', type: 'company-profile' },
  contact_details_section: { sectionKey: 'company_contact_details', type: 'company-contact-details' },
};

/**
 * Converts CMS `content_json.page.sections` dictionary format into normalized `PageSection[]`
 */
export function convertContentJsonToSections(contentJson: unknown): PageSection[] {
  if (!contentJson || typeof contentJson !== 'object') {
    return [];
  }

  const pageObj = (contentJson as { page?: { sections?: unknown } }).page;
  const rawSections = pageObj?.sections;
  if (!rawSections || typeof rawSections !== 'object' || Array.isArray(rawSections)) {
    return [];
  }

  const result: PageSection[] = [];
  let order = 0;

  for (const [rawKey, rawSectionVal] of Object.entries(rawSections as Record<string, unknown>)) {
    if (!rawSectionVal || typeof rawSectionVal !== 'object') continue;
    const rawSection = rawSectionVal as ContentJsonSection;
    const attrs = Array.isArray(rawSection.attributes) ? rawSection.attributes : [];

    const flatMap: Record<string, { type: string; value: unknown }> = {};
    for (const attr of attrs) {
      if (!attr || typeof attr.key !== 'string') continue;
      if (attr.type === 'repeater' && Array.isArray(attr.value)) {
        flatMap[attr.key] = {
          type: 'repeater',
          value: attr.value.map(normalizeContentJsonRepeaterItem),
        };
      } else {
        flatMap[attr.key] = { type: attr.type || 'text', value: attr.value };
      }
    }

    const mapped = CONTENT_JSON_SECTION_MAP[rawKey];
    const sectionKey = mapped?.sectionKey ?? rawKey;
    const sectionType = mapped?.type ?? rawKey.replace(/_section$/, '').replace(/_/g, '-');

    const elements: Array<{ name: string; type: string; value: unknown }> = [
      { name: 'section_key', type: 'text', value: sectionKey },
    ];

    if (rawKey === 'vision_mission_values_section') {
      // Split combined CMS section into Mission/Vision and Company Values sections
      result.push({
        id: order + 1,
        type: 'mission-vision',
        name: rawSection.title || 'Mission & Vision',
        order,
        content_elements: buildContentElements([
          { name: 'section_key', type: 'text', value: 'mission_vision' },
          { name: 'heading', type: 'heading', value: flatMap.heading?.value ?? null },
          { name: 'mission_title', type: 'text', value: flatMap.mission_title?.value ?? null },
          { name: 'mission', type: 'textarea', value: flatMap.mission_description?.value ?? null },
          { name: 'vision_title', type: 'text', value: flatMap.vision_title?.value ?? null },
          { name: 'vision', type: 'textarea', value: flatMap.vision_description?.value ?? null },
        ]),
      });
      order += 1;

      result.push({
        id: order + 1,
        type: 'values',
        name: String(flatMap.values_title?.value || 'Our Values'),
        order,
        content_elements: buildContentElements([
          { name: 'section_key', type: 'text', value: 'company_values' },
          { name: 'heading', type: 'heading', value: flatMap.values_title?.value ?? 'Our Values' },
          { name: 'items', type: 'repeater', value: flatMap.values?.value ?? [] },
        ]),
      });
      order += 1;
      continue;
    }

    if (rawKey === 'hero_section') {
      elements.push(
        { name: 'banner_heading', type: 'heading', value: flatMap.heading?.value ?? null },
        { name: 'banner_subtitle', type: 'textarea', value: flatMap.subtitle?.value ?? null },
        { name: 'hero_banner_bg_video', type: 'video', value: flatMap.background_video?.value ?? null },
        { name: 'hero_banner_bg_image', type: 'image', value: flatMap.background_image?.value ?? null }
      );
    } else if (rawKey === 'about_section') {
      elements.push(
        { name: 'home_about_us_heading', type: 'text', value: flatMap.section_label?.value ?? null },
        { name: 'home_about_us_sub_heading', type: 'heading', value: flatMap.heading?.value ?? null },
        { name: 'home_about_us_deatils', type: 'textarea', value: flatMap.description?.value ?? null },
        { name: 'button_label', type: 'text', value: flatMap.button_text?.value ?? null },
        { name: 'home_about_us_sub_read_more_button', type: 'url', value: flatMap.button_url?.value ?? null },
        { name: 'home_about_us_feature_image', type: 'image', value: flatMap.image?.value ?? null }
      );
    } else if (rawKey === 'who_we_are_section') {
      elements.push(
        { name: 'section_label', type: 'text', value: flatMap.section_label?.value ?? null },
        { name: 'heading', type: 'heading', value: flatMap.heading?.value ?? null },
        { name: 'description', type: 'textarea', value: flatMap.description?.value ?? null },
        { name: 'supporting_description', type: 'textarea', value: flatMap.additional_description?.value ?? null },
        { name: 'image', type: 'image', value: flatMap.image?.value ?? null }
      );
    } else {
      for (const [k, v] of Object.entries(flatMap)) {
        // Map known repeater attribute keys (statistics, focus_areas, advantages, companies) to 'items'
        if (
          v.type === 'repeater' &&
          (k === 'statistics' || k === 'focus_areas' || k === 'advantages' || k === 'companies')
        ) {
          elements.push({ name: 'items', type: 'repeater', value: v.value });
        } else {
          elements.push({ name: k, type: v.type, value: v.value });
        }
      }
    }

    result.push({
      id: order + 1,
      type: sectionType,
      name: rawSection.title || rawKey,
      order,
      content_elements: buildContentElements(elements),
    });

    order += 1;
  }

  return result;
}
