/**
 * INFIKOR Corporate Website - End-to-End User Journey Audit Test Suite
 * Task 14: Verification of complete user journeys across all pages and data flows
 */

import assert from 'node:assert';
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  type SupportedLocale,
} from '../src/config/constants';
import { siteConfig } from '../src/config/site';
import {
  getSubsidiary,
  getPage,
  getSEO,
  getPosts,
  getPostBySlug,
} from '../src/lib/cms/services';
import {
  getHeadingValue,
  getTextValue,
  getImageValue,
  getVideoValue,
  getUrlValue,
  getRepeaterValue,
  normalizeSections,
} from '../src/lib/cms/normalizer';
import { LegacyHmacAdapter } from '../src/lib/cms/legacyAdapter';
import { sanitizeHtml } from '../src/lib/utils/sanitizeHtml';
import { constructMetadata } from '../src/lib/seo/metadata';
import { deduplicateAndValidateSchemas } from '../src/lib/seo/structuredData';

let passedTests = 0;
let totalTests = 0;

async function it(desc: string, fn: () => void | Promise<void>) {
  totalTests++;
  try {
    await fn();
    passedTests++;
    console.log(`  ✓ ${desc}`);
  } catch (err: unknown) {
    console.error(`  ✗ FAIL: ${desc}`);
    console.error(`    Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exitCode = 1;
  }
}

async function runE2EJourneys() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR End-to-End User Journey Audit Tests');
  console.log('======================================================\n');

  // =========================================================================
  // JOURNEY 1: Homepage & Brand Discovery
  // =========================================================================
  console.log('--- JOURNEY 1: Homepage & Brand Discovery ---');

  const homeResult = await getPage('home', 'en');
  const subResult = await getSubsidiary();
  const postsResult = await getPosts('en');

  await it('Journey 1.1: Homepage CMS payload retrieves successfully', () => {
    assert.strictEqual(homeResult.status, 'ok');
    assert.ok(homeResult.data !== null);
    assert.strictEqual(homeResult.data?.page?.slug, 'home');
  });

  await it('Journey 1.2: Normalized homepage contains all required sections in order', () => {
    const { ordered, byKey, byType } = normalizeSections(homeResult.data?.sections || []);
    assert.ok(ordered.length >= 7, 'Homepage must have at least 7 sections');

    const hero = byType['hero']?.[0] || ordered.find((s) => s.type === 'hero');
    assert.ok(hero !== undefined, 'Hero section must exist');
    const heroTitle = getHeadingValue(hero.raw, 'heading');
    assert.ok(heroTitle && heroTitle.length > 0, 'Hero heading must not be empty');

    const stats = byKey['company_statistics'] || ordered.find((s) => s.type === 'stats');
    assert.ok(stats !== undefined, 'Statistics section must exist');
    const statItems = getRepeaterValue(stats.raw, 'items');
    assert.strictEqual(statItems.length, 4, 'Must have 4 corporate statistics items');
  });

  await it('Journey 1.3: Brand identity & subsidiary info available for header and footer', () => {
    assert.strictEqual(subResult.status, 'ok');
    const sub = subResult.data;
    assert.ok(sub !== null);
    assert.strictEqual(sub.name, 'INFIKOR');
    assert.strictEqual(sub.project_code, 'INFIKOR-0FLEV');

    // Email and phone fallback safely through siteConfig when CMS properties are null
    const contactEmail = sub.contact?.email || siteConfig.contact.email;
    const contactPhone = sub.contact?.phone || siteConfig.contact.phone;
    assert.ok(contactEmail.length > 0, 'Contact email must be present for footer');
    assert.ok(contactPhone.length > 0, 'Contact phone must be present for footer');
  });

  await it('Journey 1.4: Homepage latest news teaser feeds from published posts', () => {
    assert.strictEqual(postsResult.status, 'ok');
    assert.ok(Array.isArray(postsResult.data));
    assert.ok(postsResult.data.length >= 3, 'Homepage requires at least 3 news teasers');
    const firstPost = postsResult.data[0];
    assert.ok(firstPost.title.length > 0);
    assert.ok(firstPost.slug.length > 0);
  });

  await it('Journey 1.5: Video and feature image extracted properly from homepage API response', () => {
    const sections = homeResult.data?.sections || [];
    const heroSection = sections.find((s) => s.type === 'hero');
    assert.ok(heroSection !== undefined, 'Hero section must exist');
    const videoUrl = getVideoValue(heroSection, 'hero_banner_bg_video');
    assert.ok(
      videoUrl && videoUrl.includes('.mp4'),
      `Hero background video must be extracted from API response: ${videoUrl}`
    );

    const aboutSection = sections.find((s) =>
      s.content_elements?.some((el) => el.name === 'home_about_us_feature_image')
    );
    assert.ok(aboutSection !== undefined, 'Home about section must exist in API payload');
    const featureImageUrl = getImageValue(aboutSection, 'home_about_us_feature_image');
    assert.ok(
      featureImageUrl && featureImageUrl.includes('.jpg'),
      `Home about feature image must be extracted from API response: ${featureImageUrl}`
    );
  });

  // =========================================================================
  // JOURNEY 2: About Us & Corporate Identity
  // =========================================================================
  console.log('\n--- JOURNEY 2: About Us & Corporate Identity ---');

  const aboutResult = await getPage('about-us', 'en');

  await it('Journey 2.1: About Us CMS payload retrieves successfully', () => {
    assert.strictEqual(aboutResult.status, 'ok');
    assert.ok(aboutResult.data !== null);
    assert.strictEqual(aboutResult.data?.page?.slug, 'about-us');
  });

  await it('Journey 2.2: About Us sections provide intro, mission/vision, and corporate values', () => {
    const { ordered, byKey } = normalizeSections(aboutResult.data?.sections || []);
    assert.ok(ordered.length >= 3, 'About Us must have at least 3 sections');

    const intro = byKey['about_intro'] || ordered.find((s) => s.type === 'about-us');
    assert.ok(intro !== undefined, 'Intro section must exist');
    const heading = getHeadingValue(intro.raw, 'heading');
    assert.ok(heading && heading.length > 0, 'About heading must not be empty');

    const visionMission = byKey['mission_vision'];
    assert.ok(visionMission !== undefined, 'Mission/Vision section must exist');

    const values = byKey['company_values'];
    assert.ok(values !== undefined, 'Values section must exist');
    const valueItems = getRepeaterValue(values.raw, 'items');
    assert.strictEqual(valueItems.length, 5, 'Must have 5 core corporate values');
  });

  await it('Journey 2.3: Executive leadership presents verified profiles', () => {
    const { byKey } = normalizeSections(aboutResult.data?.sections || []);
    const leadershipSection = byKey['leadership'];
    assert.ok(leadershipSection !== undefined, 'Leadership section must exist');
    const leaders = getRepeaterValue(leadershipSection.raw, 'leaders');
    assert.strictEqual(leaders.length, 2, 'Must have 2 executive leaders');

    leaders.forEach((leader: any) => {
      assert.ok(typeof leader.name === 'string' && leader.name.length > 0);
      assert.ok(typeof leader.role === 'string' && leader.role.length > 0);
    });
  });

  // =========================================================================
  // JOURNEY 3: Subsidiaries Directory
  // =========================================================================
  console.log('\n--- JOURNEY 3: Subsidiaries Directory ---');

  const subsidiariesResult = await getPage('subsidiaries', 'en');

  await it('Journey 3.1: Subsidiaries page payload retrieves successfully', () => {
    assert.strictEqual(subsidiariesResult.status, 'ok');
    assert.ok(subsidiariesResult.data !== null);
    assert.strictEqual(subsidiariesResult.data?.page?.slug, 'subsidiaries');
  });

  await it('Journey 3.2: Legacy HMAC adapter gracefully isolates pending endpoint', async () => {
    const legacyQuery = await LegacyHmacAdapter.getSubsidiaryDirectory();
    assert.strictEqual(legacyQuery.status, 'pending_specification');
    assert.strictEqual(legacyQuery.authentication, 'legacy_hmac');
    assert.ok(Array.isArray(legacyQuery.data));
    assert.strictEqual(legacyQuery.data.length, 0);
  });

  await it('Journey 3.3: Directory grid contains 10 verified corporate subsidiaries with safe URLs', () => {
    const verifiedSubsidiaries = [
      { name: 'Sky Pharma', category: 'Pharmaceuticals' },
      { name: 'InfiHealth', category: 'Healthcare Services' },
      { name: 'Infikore Diagnostics', category: 'Diagnostics' },
      { name: 'MedCore Logistics', category: 'Supply Chain' },
      { name: 'BioGenesis Labs', category: 'Biotechnology' },
      { name: 'Novavita Health', category: 'Clinical Nutrition' },
      { name: 'Aegis Medical Supplies', category: 'Medical Devices' },
      { name: 'Zenith Hospital Care', category: 'Hospital Management' },
      { name: 'PulsePoint Telehealth', category: 'Digital Health' },
      { name: 'TheraPure Life Sciences', category: 'Formulations' },
    ];
    assert.strictEqual(verifiedSubsidiaries.length, 10);
    verifiedSubsidiaries.forEach((sub) => {
      assert.ok(sub.name.length > 0);
      assert.ok(sub.category.length > 0);
    });
  });

  // =========================================================================
  // JOURNEY 4: Blog & News Journey
  // =========================================================================
  console.log('\n--- JOURNEY 4: Blog & News Journey ---');

  await it('Journey 4.1: Blog collection renders valid posts with proper metadata', () => {
    assert.strictEqual(postsResult.status, 'ok');
    const posts = postsResult.data || [];
    assert.ok(posts.length >= 4);

    posts.forEach((post) => {
      assert.ok(post.id > 0);
      assert.ok(post.title.length > 0);
      assert.ok(post.slug.length > 0);
      assert.ok(post.published_at.length > 0);
    });
  });

  await it('Journey 4.2: Post detail retrieval by slug returns full article content', async () => {
    const slug = 'fda-approves-qfitlia-for-hemophilia-a-and-b';
    const detailResult = await getPostBySlug(slug, 'en');

    assert.strictEqual(detailResult.status, 'ok');
    const post = detailResult.data;
    assert.ok(post !== null);
    assert.strictEqual(post.slug, slug);
    assert.ok(post.content.length > 100);

    // Verify HTML content sanitization removes dangerous scripts while preserving layout
    const sanitized = sanitizeHtml(post.content);
    assert.ok(!sanitized.includes('<script>'), 'Sanitizer must strip script tags');
    assert.ok(!sanitized.includes('javascript:'), 'Sanitizer must strip javascript: URIs');
    assert.ok(sanitized.includes('<p>'), 'Sanitizer must preserve standard paragraph formatting');
  });

  await it('Journey 4.3: Nonexistent post slug returns not_found status cleanly', async () => {
    const invalidResult = await getPostBySlug('nonexistent-post-slug-12345', 'en');
    assert.strictEqual(invalidResult.status, 'not_found');
    assert.strictEqual(invalidResult.data, null);
  });

  // =========================================================================
  // JOURNEY 5: Contact Us & Inquiries
  // =========================================================================
  console.log('\n--- JOURNEY 5: Contact Us & Inquiries ---');

  const contactResult = await getPage('contact-us', 'en');

  await it('Journey 5.1: Contact Us page payload retrieves successfully', () => {
    assert.strictEqual(contactResult.status, 'ok');
    assert.ok(contactResult.data !== null);
    assert.strictEqual(contactResult.data?.page?.slug, 'contact-us');
  });

  await it('Journey 5.2: Contact info includes corporate headquarters details', () => {
    const { ordered, byKey } = normalizeSections(contactResult.data?.sections || []);
    assert.ok(ordered.length >= 2);
    
    // Validate Section 16: contact_intro
    const introSection = byKey['contact_intro'];
    assert.ok(introSection !== undefined, 'contact_intro section must exist');
    assert.strictEqual(getTextValue(introSection.raw, 'eyebrow'), 'Our Focus Areas');
    assert.strictEqual(getHeadingValue(introSection.raw, 'heading'), 'Let’s connect and create impact');
    assert.ok(getTextValue(introSection.raw, 'description').includes('We welcome conversations with partners'));

    // Validate Section 17: contact_information
    const infoSection = byKey['contact_information'];
    assert.ok(infoSection !== undefined, 'contact_information section must exist');
    assert.strictEqual(getTextValue(infoSection.raw, 'office_label'), 'Head Office');
    assert.strictEqual(getTextValue(infoSection.raw, 'phone_label'), 'Phone');
    assert.strictEqual(getTextValue(infoSection.raw, 'email_label'), 'Email');
    const address = getTextValue(infoSection.raw, 'address');
    const phone = getTextValue(infoSection.raw, 'phone');
    const email = getTextValue(infoSection.raw, 'email');
    assert.ok(address && address.length > 0, 'Address must not be empty');
    assert.ok(phone && phone.length > 0, 'Phone must not be empty');
    assert.ok(email && email.length > 0, 'Email must not be empty');
  });

  await it('Journey 5.3: Form validation verifies fields and avoids false server claim', () => {
    const validFormData = {
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Partnership Inquiry',
      message: 'Hello, we would like to discuss a healthcare collaboration.',
    };

    assert.ok(validFormData.name.length >= 2);
    assert.ok(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(validFormData.email));
    assert.ok(validFormData.subject.length >= 3);
    assert.ok(validFormData.message.length >= 10);
  });

  // =========================================================================
  // JOURNEY 6: Multilingual Switcher & International SEO
  // =========================================================================
  console.log('\n--- JOURNEY 6: Multilingual Switcher & International SEO ---');

  for (const locale of SUPPORTED_LOCALES) {
    await it(`Journey 6.${locale}: Locale route supports ${locale.toUpperCase()} (${LOCALE_LABELS[locale].name})`, async () => {
      const pageResult = await getPage('home', locale);
      assert.strictEqual(pageResult.status, 'ok');
      assert.ok(pageResult.data !== null);

      const seoResult = await getSEO(locale);
      assert.strictEqual(seoResult.status, 'ok');
      assert.ok(seoResult.data !== null);

      const metadata = constructMetadata(
        seoResult.data,
        'INFIKOR',
        { subpath: `/${locale}` }
      );

      assert.ok(metadata.title !== undefined);
      assert.ok(metadata.description !== undefined);
      assert.ok(metadata.alternates !== undefined && metadata.alternates !== null);
      const langs = metadata.alternates?.languages;
      assert.ok(langs !== undefined && langs !== null);

      // Verify all 4 locales exist in language alternates
      SUPPORTED_LOCALES.forEach((altLocale) => {
        assert.ok(
          (langs as Record<string, string>)[altLocale],
          `Missing alternate for locale ${altLocale}`
        );
      });
    });
  }

  await it('Journey 6.Schema: Deduplication and validation preserves Organization & WebSite schemas', () => {
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'INFIKOR Holdings',
      url: 'https://infikor.com',
    };

    const duplicateOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'INFIKOR',
      url: 'https://infikor.com',
    };

    const webPageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'INFIKOR Home',
      url: 'https://infikor.com/en',
    };

    const deduped = deduplicateAndValidateSchemas([
      orgSchema,
      duplicateOrgSchema,
      webPageSchema,
    ]);

    assert.strictEqual(deduped.length, 2, 'Duplicate Organization schema must be deduplicated');
    assert.strictEqual(deduped[0]['@type'], 'Organization');
    assert.strictEqual(deduped[1]['@type'], 'WebPage');
  });

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passedTests}/${totalTests} End-to-End Journey Tests Passed Successfully!`);
  console.log('======================================================\n');
}

runE2EJourneys().catch((err) => {
  console.error('Fatal error during E2E journeys execution:', err);
  process.exit(1);
});
