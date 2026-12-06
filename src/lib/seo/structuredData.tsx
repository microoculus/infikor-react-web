import React from 'react';

/**
 * Validates and deduplicates schema.org JSON-LD objects.
 * Prevents multiple identical Organization or WebPage definitions.
 */
export function deduplicateAndValidateSchemas(
  schemas: unknown[] | null | undefined
): Record<string, unknown>[] {
  if (!Array.isArray(schemas)) return [];

  const seenKeys = new Set<string>();
  const validatedList: Record<string, unknown>[] = [];

  for (const item of schemas) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }

    const obj = item as Record<string, unknown>;
    const type = typeof obj['@type'] === 'string' ? obj['@type'].trim() : '';
    const context = typeof obj['@context'] === 'string' ? obj['@context'].trim() : '';

    // Must have a valid schema.org context and non-empty type
    if (!type || !context.includes('schema.org')) {
      continue;
    }

    // For singleton root schemas (Organization, WebSite), deduplicate strictly on @type
    const isSingletonType = ['Organization', 'WebSite'].includes(type);
    const identifier = isSingletonType ? '' : String(obj.url || obj.name || obj.headline || '').trim();
    const dedupKey = `${type}::${identifier}`;

    if (seenKeys.has(dedupKey)) {
      continue;
    }

    seenKeys.add(dedupKey);
    validatedList.push(obj);
  }

  return validatedList;
}

interface StructuredDataScriptProps {
  schemas: unknown[] | null | undefined;
}

export function StructuredDataScript({ schemas }: StructuredDataScriptProps) {
  const validSchemas = deduplicateAndValidateSchemas(schemas);

  if (validSchemas.length === 0) {
    return null;
  }

  return (
    <>
      {validSchemas.map((schema, index) => (
        <script
          key={`${String(schema['@type'])}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
