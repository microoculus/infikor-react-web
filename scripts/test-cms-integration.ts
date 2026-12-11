/**
 * CMS Integration Verification Test Runner
 * Validates Phase 2 types, Zod schemas, normalizers, fixtures and services.
 */

import {
  createApiResponseSchema,
  SubsidiarySchema,
  PageSEOSchema,
  PagePayloadSchema,
  PostSchema,
} from '../src/lib/cms/schemas';
import {
  getSectionValue,
  getTextValue,
  getHeadingValue,
  getUrlValue,
  getImageValue,
  getVideoValue,
  getRepeaterValue,
  getJsonValue,
  normalizeSection,
  normalizeSections,
  convertContentJsonToSections,
} from '../src/lib/cms/normalizer';
import { LegacyHmacAdapter } from '../src/lib/cms/legacyAdapter';
import { CMS_FIXTURES } from '../src/lib/cms/fixtures';
import type { PageSection } from '../src/lib/cms/types';
import { z } from 'zod';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion Failed: ${message}`);
  }
  console.log(`  ✓ ${message}`);
}

async function runTests() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR Phase 2 CMS Integration Test Suite');
  console.log('======================================================\n');

  // TEST 1: Subsidiary Schema Validation
  console.log('--- Test 1: Subsidiary Schema Validation ---');
  const subParsed = createApiResponseSchema(
    z.object({ subsidiary: SubsidiarySchema }).passthrough()
  ).safeParse(CMS_FIXTURES.subsidiary);
  assert(subParsed.success, 'Subsidiary fixture parsed successfully against Zod schema');
  assert(subParsed.data?.data.subsidiary.name === 'INFIKOR', 'Subsidiary name is INFIKOR');
  assert(subParsed.data?.data.subsidiary.project_code === 'INFIKOR-0FLEV', 'Subsidiary project_code is INFIKOR-0FLEV');

  // TEST 2: SEO Schema Validation
  console.log('\n--- Test 2: Global SEO Schema Validation ---');
  const seoParsed = createApiResponseSchema(
    z.object({ seo: PageSEOSchema }).passthrough()
  ).safeParse(CMS_FIXTURES.seo);
  assert(seoParsed.success, 'Global SEO fixture parsed successfully against Zod schema');
  assert(seoParsed.data?.data.seo.title === 'INFIKOR', 'SEO title matches');
  assert(seoParsed.data?.data.seo.canonical === 'https://infikor.com', 'SEO canonical URL matches');

  // TEST 3: Pages Validation (Home, About Us, Subsidiaries, Contact Us)
  console.log('\n--- Test 3: Page Payloads Validation ---');
  const pageKeys = ['home', 'about-us', 'subsidiaries', 'contact-us'] as const;
  for (const key of pageKeys) {
    const rawPage = CMS_FIXTURES.pages[key];
    const pageParsed = createApiResponseSchema(PagePayloadSchema).safeParse(rawPage);
    assert(pageParsed.success, `Page fixture '${key}' parsed successfully against PagePayloadSchema`);
    assert(pageParsed.data?.data.page.slug === key, `Page '${key}' slug matches`);
    assert((pageParsed.data?.data.sections.length ?? 0) > 0, `Page '${key}' has sections (count: ${pageParsed.data?.data.sections.length})`);
  }

  // TEST 4: Posts Validation
  console.log('\n--- Test 4: Published Posts Validation ---');
  const postsParsed = createApiResponseSchema(z.array(PostSchema)).safeParse(CMS_FIXTURES.posts);
  if (!postsParsed.success) {
    console.error('Posts schema error:', JSON.stringify(postsParsed.error.format(), null, 2));
  }
  assert(postsParsed.success, 'Posts fixture parsed successfully against PostSchema[]');
  assert(postsParsed.data?.data.length === 4, 'Contains 4 published posts');
  const firstPost = postsParsed.data?.data[0];
  assert(firstPost?.slug === 'fda-approves-qfitlia-for-hemophilia-a-and-b', 'First post slug validated');
  assert(typeof firstPost?.content === 'string' && firstPost.content.length > 50, 'First post content is HTML string');

  // TEST 5: Data Normalization Helpers
  console.log('\n--- Test 5: Section Value Extraction & Normalizers ---');
  const homeHeroSection = CMS_FIXTURES.pages.home.data.sections[0] as unknown as PageSection;
  assert(homeHeroSection.type === 'hero', 'Home section 0 is hero');

  const headingVal = getHeadingValue(homeHeroSection, 'heading');
  assert(headingVal === 'INFIKOR: investing in healthcare', `Heading extracted: "${headingVal}"`);

  const descVal = getTextValue(homeHeroSection, 'description');
  assert(descVal.startsWith('Founded in 2022'), 'Description extracted');

  const btnUrl = getUrlValue(homeHeroSection, 'button_url');
  assert(btnUrl === 'https://infikor.com/about-us.html', `Button URL extracted: "${btnUrl}"`);

  const imgVal = getImageValue(homeHeroSection, 'image', 'fallback-image.jpg');
  assert(imgVal === 'fallback-image.jpg', 'Null image safely falls back to fallback string');

  const homeStatsSection = CMS_FIXTURES.pages.home.data.sections[1] as unknown as PageSection;
  const statsRepeater = getRepeaterValue(homeStatsSection, 'items');
  assert(statsRepeater.length === 4, `Stats items extracted: ${statsRepeater.length} items`);

  const normalized = normalizeSection(homeHeroSection);
  assert(normalized.elements.section_key === 'hero_about', 'Section elements converted to dictionary');
  assert(normalized.raw.id === 1, 'Raw CMS section preserved in normalized output');

  const videoVal = getVideoValue(homeHeroSection, 'hero_banner_bg_video');
  assert(
    videoVal === 'https://cms.infikor.com/storage/media/1/59f83e08-79db-4f4c-8bbe-90b5d349fd45.mp4',
    `Hero video extracted from API: ${videoVal}`
  );

  const homeAboutSection = CMS_FIXTURES.pages.home.data.sections[9] as unknown as PageSection;
  const aboutImgVal = getImageValue(homeAboutSection, 'home_about_us_feature_image');
  assert(
    aboutImgVal === 'https://cms.infikor.com/storage/media/26/0a92284f-2078-405b-a68a-74768892db42.jpg',
    `Home about feature image extracted from API: ${aboutImgVal}`
  );

  const normalizedAll = normalizeSections(CMS_FIXTURES.pages.home.data.sections as unknown as PageSection[]);
  assert(
    normalizedAll.ordered.length === CMS_FIXTURES.pages.home.data.sections.length,
    `All ${CMS_FIXTURES.pages.home.data.sections.length} home sections ordered`
  );
  assert(normalizedAll.byKey['company_statistics'] !== undefined, 'Indexed by section_key "company_statistics"');
  assert(normalizedAll.byType['hero']?.length === 1, 'Indexed by section type "hero"');

  // TEST 6: Legacy HMAC Adapter
  console.log('\n--- Test 6: Legacy HMAC Adapter ---');
  const subLegacy = await LegacyHmacAdapter.getSubsidiaries();
  assert(subLegacy.status === 'pending_specification', 'Legacy subsidiaries returns pending_specification');
  assert(subLegacy.data === null, 'Legacy subsidiaries data is safely null');
  assert(subLegacy.authentication === 'legacy_hmac', 'Authentication marked as legacy_hmac');

  const blogLegacy = await LegacyHmacAdapter.getBlogNews();
  assert(blogLegacy.status === 'pending_specification', 'Legacy blogs-news returns pending_specification');
  assert(blogLegacy.data === null, 'Legacy blogs-news data is safely null');

  // TEST 7: Security Invariants
  console.log('\n--- Test 7: Security Invariants ---');
  const legacyRecord = subLegacy as unknown as Record<string, unknown>;
  assert(typeof legacyRecord.apiKey === 'undefined', 'No API key in legacy adapter result');
  assert(typeof legacyRecord.headers === 'undefined', 'No request headers in legacy adapter result');

  // TEST 8: content_json.page.sections Adapter (Postman CMS v2 format)
  console.log('\n--- Test 8: content_json.page.sections Adapter ---');
  const sampleContentJson = {
    page: {
      title: 'Home',
      slug: 'home',
      source_language: 'en',
      sections: {
        hero_section: {
          title: 'Hero Banner',
          attributes: [
            { key: 'heading', type: 'text', value: 'Empowering Healthcare. Uniting Excellence. Globally.' },
            { key: 'subtitle', type: 'textarea', value: 'INFiKOR, we invest in visionary healthcare ventures.' },
            { key: 'background_video', type: 'video', value: null },
          ],
        },
        about_section: {
          title: 'About INFiKOR',
          attributes: [
            { key: 'section_label', type: 'text', value: 'About INFiKOR' },
            { key: 'heading', type: 'text', value: 'Your Strategic Partner in Health & Pharma Investments' },
            { key: 'button_text', type: 'text', value: 'Read more' },
            { key: 'button_url', type: 'url', value: '/about-us' },
          ],
        },
        statistics_section: {
          title: 'Company Statistics',
          attributes: [
            {
              key: 'statistics',
              type: 'repeater',
              value: [
                {
                  attributes: [
                    { key: 'number', type: 'text', value: '125+' },
                    { key: 'label', type: 'text', value: 'Products' },
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  };
  const convertedSections = convertContentJsonToSections(sampleContentJson);
  assert(convertedSections.length === 3, `Converted 3 content_json sections (got ${convertedSections.length})`);
  const normConverted = normalizeSections(convertedSections);
  assert(normConverted.byKey['hero_about'] !== undefined, 'hero_section mapped to hero_about');
  assert(normConverted.byKey['home_about_us'] !== undefined, 'about_section mapped to home_about_us');
  assert(normConverted.byKey['company_statistics'] !== undefined, 'statistics_section mapped to company_statistics');
  const statsItems = getRepeaterValue<{ value: number; suffix?: string; label: string }>(
    normConverted.byKey['company_statistics'].raw,
    'items',
    []
  );
  assert(statsItems[0]?.value === 125 && statsItems[0]?.suffix === '+', 'Stat "125+" parsed into value=125 and suffix="+"');

  console.log('\n======================================================');
  console.log('🎉 ALL Phase 2 Integration Tests Passed Successfully!');
  console.log('======================================================\n');
}

runTests().catch((err) => {
  console.error('\n❌ Test execution failed:', err);
  process.exit(1);
});
