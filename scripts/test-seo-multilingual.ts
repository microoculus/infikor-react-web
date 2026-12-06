import { constructMetadata } from '../src/lib/seo/metadata';
import { deduplicateAndValidateSchemas } from '../src/lib/seo/structuredData';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_LABELS } from '../src/config/constants';
import sitemap from '../src/app/sitemap';
import robots from '../src/app/robots';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ Assertion failed: ${message}`);
    process.exit(1);
  }
  console.log(`  ✓ ${message}`);
}

async function runSeoMultilingualTests() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR Phase 9 Multilingual & SEO Test Suite');
  console.log('======================================================\n');

  // Test 1: Supported Locales Configuration
  console.log('--- Test 1: Supported Languages Configuration ---');
  assert(SUPPORTED_LOCALES.includes('en'), 'English (en) supported');
  assert(SUPPORTED_LOCALES.includes('fr'), 'French (fr) supported');
  assert(SUPPORTED_LOCALES.includes('de'), 'German (de) supported');
  assert(SUPPORTED_LOCALES.includes('uk'), 'Ukrainian (uk) supported');
  assert(DEFAULT_LOCALE === 'en', 'Default locale is English');
  assert(LOCALE_LABELS.uk.name === 'Ukrainian', 'Ukrainian label verified');
  assert(LOCALE_LABELS.fr.nativeName === 'Français', 'French native name verified');

  // Test 2: Dynamic SEO Metadata Construction
  console.log('\n--- Test 2: Dynamic SEO Metadata Construction ---');
  const meta = constructMetadata(
    {
      title: 'Global Healthcare Leadership',
      description: 'Strategic healthcare investment holding company.',
      canonical: 'https://infikor.com/en/about-us',
      robots: 'index, follow',
      indexable: true,
      open_graph: {
        title: 'INFIKOR Healthcare Leadership',
        description: 'Strategic healthcare holding company.',
        url: 'https://infikor.com/en/about-us',
        type: 'website',
      },
    },
    'Fallback Title',
    { subpath: '/en/about-us' }
  );

  assert(
    (meta.title as { default?: string })?.default === 'Global Healthcare Leadership',
    'Dynamic title matches'
  );
  assert(meta.description === 'Strategic healthcare investment holding company.', 'Dynamic description matches');
  assert(meta.robots === 'index, follow', 'Robots directive matches');
  assert(meta.alternates?.canonical === 'https://infikor.com/en/about-us', 'Canonical URL matches');

  // Test 3: Hreflang and Language Alternates
  console.log('\n--- Test 3: Hreflang & Language Alternates ---');
  const languages = meta.alternates?.languages as Record<string, string>;
  assert(Boolean(languages), 'Language alternates present');
  assert(Boolean(languages?.en), 'Contains en alternate');
  assert(Boolean(languages?.fr), 'Contains fr alternate');
  assert(Boolean(languages?.de), 'Contains de alternate');
  assert(Boolean(languages?.uk), 'Contains uk alternate');
  assert(Boolean(languages?.['x-default']), 'Contains x-default alternate');
  assert(languages?.['x-default'].includes('/en'), 'x-default points to default English route');

  // Test 4: Respect indexable & noindex directives
  console.log('\n--- Test 4: Indexable & Robots Respect ---');
  const noIndexMeta = constructMetadata(
    {
      title: 'Private Staging Page',
      indexable: false,
    },
    'Private Staging'
  );
  assert(noIndexMeta.robots === 'noindex, nofollow', 'Unindexable page sets noindex, nofollow');

  // Test 5: Structured Data Deduplication & Validation
  console.log('\n--- Test 5: Structured Data Deduplication & Validation ---');
  const mockSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'INFIKOR',
      url: 'https://infikor.com',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization', // Duplicate Organization
      name: 'INFIKOR',
      url: 'https://infikor.com',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'About Us',
      url: 'https://infikor.com/en/about-us',
    },
    null, // Malformed
    'invalid string schema', // Malformed
    { '@type': 'MissingContext' }, // Missing @context
  ];

  const cleanSchemas = deduplicateAndValidateSchemas(mockSchemas);
  assert(cleanSchemas.length === 2, 'Deduplicated to exactly 2 valid unique schemas');
  assert(cleanSchemas[0]['@type'] === 'Organization', 'First schema is Organization');
  assert(cleanSchemas[1]['@type'] === 'WebPage', 'Second schema is WebPage');

  // Test 6: Dynamic Sitemap Generation
  console.log('\n--- Test 6: Dynamic Sitemap Generation ---');
  const sitemapEntries = await sitemap();
  assert(Array.isArray(sitemapEntries), 'Sitemap returns an array');
  assert(sitemapEntries.length > 0, 'Sitemap has entries');

  const sitemapUrls = sitemapEntries.map((e) => e.url);
  assert(sitemapUrls.some((u) => u.endsWith('/en')), 'Sitemap contains /en home');
  assert(sitemapUrls.some((u) => u.includes('/en/about-us')), 'Sitemap contains /en/about-us');
  assert(sitemapUrls.some((u) => u.includes('/en/subsidiaries')), 'Sitemap contains /en/subsidiaries');
  assert(sitemapUrls.some((u) => u.includes('/en/blog')), 'Sitemap contains /en/blog');
  assert(sitemapUrls.some((u) => u.includes('/en/contact-us')), 'Sitemap contains /en/contact-us');
  assert(
    sitemapUrls.some((u) => u.includes('fda-approves-qfitlia')),
    'Sitemap contains published blog post URLs'
  );

  // Test 7: Robots.txt Configuration
  console.log('\n--- Test 7: Robots.txt Configuration ---');
  const robotsConfig = robots();
  assert(Boolean(robotsConfig.rules), 'Robots rules configured');
  assert(Boolean(robotsConfig.sitemap), 'Sitemap linked in robots.txt');
  assert(Boolean(robotsConfig.sitemap?.includes('sitemap.xml')), 'Points to sitemap.xml');

  console.log('\n======================================================');
  console.log('🎉 ALL Phase 9 Multilingual & SEO Tests Passed!');
  console.log('======================================================\n');
}

runSeoMultilingualTests().catch((err) => {
  console.error('Fatal SEO test error:', err);
  process.exit(1);
});
