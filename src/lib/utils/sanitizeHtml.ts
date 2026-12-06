/**
 * Safe HTML Sanitizer for CMS Rich Text content.
 * Removes script injection, styles, unsafe tags and attributes,
 * while preserving legitimate editorial markup.
 */

// Permitted HTML tags in CMS editorial articles
const ALLOWED_TAGS = new Set([
  'p', 'br', 'hr',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'u', 's', 'strike',
  'ul', 'ol', 'li',
  'blockquote', 'cite', 'q',
  'a', 'span', 'div',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'img', 'figure', 'figcaption',
  'pre', 'code'
]);

/**
 * Strips dangerous tags (scripts, objects, embeds, iframes, styles, form controls).
 */
export function sanitizeHtml(rawHtml: string | null | undefined): string {
  if (!rawHtml || typeof rawHtml !== 'string') {
    return '';
  }

  let html = rawHtml;

  // 1. Remove dangerous blocks completely (tags + their inner contents)
  html = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  html = html.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');
  html = html.replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '');
  html = html.replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '');
  html = html.replace(/<embed\b[^>]*>/gi, '');
  html = html.replace(/<applet\b[^<]*(?:(?!<\/applet>)<[^<]*)*<\/applet>/gi, '');
  html = html.replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, '');

  // 2. Remove all event handlers like onload=, onclick=, onerror=
  html = html.replace(/\s*on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // 3. Remove style attributes to prevent inline style injections and CSS expressions
  html = html.replace(/\s*style\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // 4. Remove javascript: or data: URIs in href, src, or other attributes
  html = html.replace(/(href|src|action|data-[\w-]+)\s*=\s*["']?\s*(?:javascript|data|vbscript):[^"'>\s]*/gi, '$1="#"');

  // 5. Secure anchor tags: enforce rel="noopener noreferrer" and target="_blank" on external URLs
  html = html.replace(/<a\b([^>]*)>/gi, (match, attrs) => {
    // Check if href is present
    const hasHref = /href\s*=\s*["']([^"']*)["']/i.exec(attrs);
    const href = hasHref ? hasHref[1] : '';

    const isExternal = /^https?:\/\//i.test(href);
    const cleanAttrs = attrs
      .replace(/\s*target\s*=\s*["'][^"']*["']/gi, '')
      .replace(/\s*rel\s*=\s*["'][^"']*["']/gi, '');

    if (isExternal) {
      return `<a ${cleanAttrs} target="_blank" rel="noopener noreferrer">`;
    }
    return `<a ${cleanAttrs}>`;
  });

  // 5. Remove any unapproved tags while keeping their inner text
  html = html.replace(/<\/?([a-z0-9]+)\b([^>]*)>/gi, (tagMatch, tagName, attrs) => {
    const lower = tagName.toLowerCase();
    if (!ALLOWED_TAGS.has(lower)) {
      return '';
    }
    return tagMatch;
  });

  return html;
}
