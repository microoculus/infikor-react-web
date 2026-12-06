import { LegacyHmacAdapter } from '../src/lib/cms/legacyAdapter';
import type { SubsidiaryRecord } from '../src/lib/cms/types';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ Assertion failed: ${message}`);
    process.exit(1);
  }
  console.log(`  ✓ ${message}`);
}

async function runSubsidiariesTests() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR Phase 6 Subsidiaries Adapter Tests');
  console.log('======================================================\n');

  // Test 1: Empty directory
  console.log('--- Test 1: Empty Directory Handling ---');
  const emptyList = LegacyHmacAdapter.normalizeSubsidiaryList([]);
  assert(Array.isArray(emptyList), 'Empty input returns an array');
  assert(emptyList.length === 0, 'Empty input returns 0 records');

  // Test 2: API unavailable / pending specification
  console.log('\n--- Test 2: API Unavailable / Legacy HMAC Isolation ---');
  const adapterResult = await LegacyHmacAdapter.getSubsidiaryDirectory({
    path: '/api/subsidiaries?per_page=15',
    authentication: 'legacy_hmac',
    exclude_subsidiary_id: 1,
  });
  assert(adapterResult.status === 'pending_specification', 'Status is pending_specification');
  assert(Array.isArray(adapterResult.data), 'Data is an array');
  assert(adapterResult.data.length === 0, 'Data is empty (no fabricated entities)');
  assert(adapterResult.total === 0, 'Total count is 0');
  assert(adapterResult.authentication === 'legacy_hmac', 'Authentication marked as legacy_hmac');
  assert(!JSON.stringify(adapterResult).includes('api_key'), 'No API secrets leaked in response');

  // Test 3: Missing logo handling
  console.log('\n--- Test 3: Missing Logo Handling ---');
  const recordNoLogo = LegacyHmacAdapter.normalizeSubsidiaryRecord({
    id: 10,
    name: 'PharmaTech Solutions',
    slug: 'pharmatech-solutions',
    domain: 'https://pharmatech.example.com',
    logo_url: null,
  });
  assert(recordNoLogo !== null, 'Record parsed despite null logo_url');
  assert(recordNoLogo?.logo_url === null, 'logo_url is safely null');

  const recordEmptyLogo = LegacyHmacAdapter.normalizeSubsidiaryRecord({
    id: 11,
    name: 'BioGenics Corp',
    slug: 'biogenics-corp',
    domain: 'biogenics.example.com',
    logo_url: '   ',
  });
  assert(recordEmptyLogo?.logo_url === null, 'Whitespace logo_url is sanitized to null');

  // Test 4: Missing & invalid domain handling
  console.log('\n--- Test 4: Missing & Invalid Domain Handling ---');
  const recordNoDomain = LegacyHmacAdapter.normalizeSubsidiaryRecord({
    id: 12,
    name: 'Healthcare Logistics',
    slug: 'healthcare-logistics',
    domain: null,
    logo_url: 'https://example.com/logo.png',
  });
  assert(recordNoDomain?.domain === null, 'null domain preserved safely');

  const recordMaliciousDomain = LegacyHmacAdapter.normalizeSubsidiaryRecord({
    id: 13,
    name: 'Exploit Entity',
    slug: 'exploit-entity',
    domain: 'javascript:alert(1)',
  });
  assert(recordMaliciousDomain?.domain === null, 'Dangerous javascript: URI rejected and sanitized to null');

  const recordBareDomain = LegacyHmacAdapter.normalizeSubsidiaryRecord({
    id: 14,
    name: 'Valid Bare Domain',
    slug: 'valid-bare',
    domain: 'skypharma.ae',
  });
  assert(recordBareDomain?.domain === 'https://skypharma.ae/', 'Bare domain prefixed with safe https:// protocol');

  // Test 5: Invalid response / malformed records
  console.log('\n--- Test 5: Malformed Records Rejection ---');
  assert(LegacyHmacAdapter.normalizeSubsidiaryRecord(null) === null, 'null raw record returns null');
  assert(LegacyHmacAdapter.normalizeSubsidiaryRecord('string') === null, 'string raw record returns null');
  assert(LegacyHmacAdapter.normalizeSubsidiaryRecord({ id: 0, name: 'Missing Slug' }) === null, 'Missing slug rejected');
  assert(LegacyHmacAdapter.normalizeSubsidiaryRecord({ slug: 'only-slug' }) === null, 'Missing id and name rejected');

  // Test 6: Multiple records & exclusion filter
  console.log('\n--- Test 6: Multiple Records & Exclusion Filter ---');
  const mockRawData = [
    {
      id: 1, // Holding parent company (should be excluded)
      name: 'INFIKOR Holdings',
      slug: 'infikor-holdings',
      domain: 'infikor.com',
    },
    {
      id: 2,
      name: 'Sky Pharma',
      slug: 'sky-pharma',
      domain: 'skypharma.example.com',
      logo_url: '/img/subsidiaries/sky.jpg',
    },
    {
      id: 3,
      name: 'Sance Laboratories',
      slug: 'sance-labs',
      domain: 'https://sance.example.com',
      logo_url: '/img/subsidiaries/sance.jpg',
    },
    {
      id: 4,
      name: 'Gydan Diagnostics',
      slug: 'gydan-diagnostics',
      domain: 'gydan.example.com',
      logo_url: null,
    },
  ];

  const normalizedList = LegacyHmacAdapter.normalizeSubsidiaryList(
    mockRawData,
    'https://infikor.com/{slug}.html',
    1 // Exclude subsidiary ID 1 as per CMS configuration
  );

  assert(normalizedList.length === 3, 'Excluded subsidiary ID 1 correctly (length is 3)');
  assert(!normalizedList.some((rec) => rec.id === 1), 'Subsidiary ID 1 is not in list');
  assert(normalizedList[0].name === 'Sky Pharma', 'First normalized item name is Sky Pharma');
  assert(
    normalizedList[0].detail_url === 'https://infikor.com/sky-pharma.html',
    'Detail URL formatted accurately from pattern'
  );
  assert(normalizedList[1].logo_url === '/img/subsidiaries/sance.jpg', 'Logo URL preserved');
  assert(normalizedList[2].logo_url === null, 'Null logo URL handled safely');

  // Test 7: Page Payload & Text Direction (LTR / RTL)
  console.log('\n--- Test 7: Subsidiaries Page API Payload & Text Direction ---');
  const pageSubsidiaries = (await import('../src/lib/cms/fixtures/page-subsidiaries.json')).default;
  assert(pageSubsidiaries.data.page.title === 'Our Subsidiaries', 'Page title is Our Subsidiaries');
  assert(pageSubsidiaries.data.sections.length === 2, 'Page has 2 sections');
  
  const introSec = pageSubsidiaries.data.sections.find((s: any) => s.content_elements.some((e: any) => e.value === 'subsidiaries_intro'));
  assert(Boolean(introSec), 'Found subsidiaries_intro section');
  const introHeading = introSec?.content_elements.find((e: any) => e.name === 'heading')?.value;
  const introDesc = introSec?.content_elements.find((e: any) => e.name === 'description')?.value;
  assert(introHeading === 'Our Subsidiaries', 'Intro heading matches API');
  assert(typeof introDesc === 'string' && introDesc.includes('INFIKOR brings together'), 'Intro description matches API');

  const dirSec = pageSubsidiaries.data.sections.find((s: any) => s.content_elements.some((e: any) => e.value === 'subsidiary_directory'));
  assert(Boolean(dirSec), 'Found subsidiary_directory section');
  const dirHeading = dirSec?.content_elements.find((e: any) => e.name === 'heading')?.value;
  assert(dirHeading === 'Companies across our network', 'Directory heading matches API');

  assert(pageSubsidiaries.meta.text_direction === 'ltr', 'Default text direction is LTR');

  // Verify text direction helper for both LTR and RTL
  const resolveDir = (metaDir?: string | null, fallback = 'ltr') => metaDir === 'rtl' ? 'rtl' : fallback;
  assert(resolveDir('ltr') === 'ltr', 'LTR resolved correctly');
  assert(resolveDir('rtl') === 'rtl', 'RTL resolved correctly');
  assert(resolveDir(null, 'ltr') === 'ltr', 'Null fallback resolved correctly');

  console.log('\n======================================================');
  console.log('🎉 ALL Phase 6 Subsidiaries Adapter Tests Passed!');
  console.log('======================================================\n');
}

runSubsidiariesTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
