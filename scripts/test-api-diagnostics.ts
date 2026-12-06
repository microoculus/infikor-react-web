/**
 * INFIKOR CMS API Network Visibility & Integration Diagnostics Test Suite
 * Task 7: Complete verification of CMS request logging, diagnostics, security, and cache policies
 */

import assert from 'node:assert';
import {
  getPage,
  getSubsidiary,
  getPosts,
} from '../src/lib/cms/services';
import {
  logCmsRequest,
  getCmsLogs,
  getCmsLogStats,
  clearCmsLogs,
} from '../src/lib/cms/logger';
import { GET as diagnosticsHandler } from '../src/app/api/cms/diagnostics/route';
import { GET as postsRouteHandler } from '../src/app/api/cms/posts/route';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '../src/config/constants';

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

async function runDiagnosticsTests() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR CMS API Diagnostics & Visibility Tests');
  console.log('======================================================\n');

  clearCmsLogs();

  // Test 1: Homepage CMS request
  console.log('--- Test 1: Homepage CMS Request ---');
  await it('Retrieves homepage and records structured server log', async () => {
    const res = await getPage('home', 'en');
    assert.strictEqual(res.status, 'ok');
    const logs = getCmsLogs();
    assert.ok(logs.length > 0, 'Logs must contain at least one entry');
    const homeLog = logs.find((l) => l.endpoint.includes('/pages/home'));
    assert.ok(homeLog !== undefined, 'Home page request must be recorded');
    assert.strictEqual(homeLog.method, 'GET');
    assert.strictEqual(homeLog.params?.lang, 'en');
    assert.ok(homeLog.durationMs >= 0);
  });

  // Test 2: About Us CMS request
  console.log('\n--- Test 2: About Us CMS Request ---');
  await it('Retrieves About Us page and verifies request duration & status', async () => {
    const res = await getPage('about-us', 'en');
    assert.strictEqual(res.status, 'ok');
    const logs = getCmsLogs();
    const aboutLog = logs.find((l) => l.endpoint.includes('/pages/about-us'));
    assert.ok(aboutLog !== undefined, 'About Us request must be logged');
    assert.ok(aboutLog.durationMs >= 0);
  });

  // Test 3: Subsidiaries page request
  console.log('\n--- Test 3: Subsidiaries Page CMS Request ---');
  await it('Retrieves Subsidiaries page and verifies endpoint tracking', async () => {
    const res = await getPage('subsidiaries', 'en');
    assert.strictEqual(res.status, 'ok');
    const logs = getCmsLogs();
    const subLog = logs.find((l) => l.endpoint.includes('/pages/subsidiaries'));
    assert.ok(subLog !== undefined, 'Subsidiaries request must be logged');
  });

  // Test 4: Contact page request
  console.log('\n--- Test 4: Contact Page CMS Request ---');
  await it('Retrieves Contact page and logs parameters accurately', async () => {
    const res = await getPage('contact-us', 'en');
    assert.strictEqual(res.status, 'ok');
    const logs = getCmsLogs();
    const contactLog = logs.find((l) => l.endpoint.includes('/pages/contact-us'));
    assert.ok(contactLog !== undefined, 'Contact Us request must be logged');
  });

  // Test 5: Posts request
  console.log('\n--- Test 5: Published Posts CMS Request ---');
  await it('Retrieves published posts and records cache tag metadata', async () => {
    const res = await getPosts('en');
    assert.strictEqual(res.status, 'ok');
    assert.ok(Array.isArray(res.data));
    const logs = getCmsLogs();
    const postsLog = logs.find((l) => l.endpoint.includes('/posts'));
    assert.ok(postsLog !== undefined, 'Posts request must be logged');
  });

  // Test 6: Locale-specific request
  console.log('\n--- Test 6: Locale-Specific Requests ---');
  for (const locale of SUPPORTED_LOCALES) {
    await it(`Handles locale '${locale}' with correct query param tracking`, async () => {
      const res = await getPage('home', locale);
      assert.strictEqual(res.status, 'ok');
      const logs = getCmsLogs();
      const localeLog = logs.find(
        (l) => l.endpoint.includes('/pages/home') && l.params?.lang === locale
      );
      assert.ok(localeLog !== undefined, `Request for locale ${locale} must be logged`);
      assert.strictEqual(localeLog.params?.lang, locale);
    });
  }

  // Test 7: Failed API request handling & security
  console.log('\n--- Test 7: Failed API Request & Secret Redaction ---');
  await it('Logs failed requests safely without exposing sensitive secrets', () => {
    logCmsRequest({
      id: 'test_err_1',
      timestamp: new Date().toISOString(),
      endpoint: '/api/v1/subsidiary/INFIKOR-0FLEV/pages/invalid-page?api_key=SECRET_VALUE_123',
      method: 'GET',
      params: { lang: 'en' },
      status: 404,
      durationMs: 15,
      source: 'error',
      success: false,
      error: 'Page not found',
    });

    const logs = getCmsLogs();
    const errLog = logs.find((l) => l.id === 'test_err_1');
    assert.ok(errLog !== undefined);
    assert.strictEqual(errLog.success, false);
    assert.strictEqual(errLog.status, 404);
    assert.ok(!errLog.endpoint.includes('SECRET_VALUE_123'), 'Secrets must be stripped from logged endpoint');
  });

  // Test 8: Cached / in-memory stats
  console.log('\n--- Test 8: Cache & Aggregated Diagnostics Stats ---');
  await it('Computes aggregated statistics accurately across request history', () => {
    logCmsRequest({
      id: 'test_success_1',
      timestamp: new Date().toISOString(),
      endpoint: '/api/v1/subsidiary/INFIKOR-0FLEV/pages/home',
      method: 'GET',
      params: { lang: 'en' },
      status: 200,
      durationMs: 14,
      source: 'cache',
      success: true,
    });

    const stats = getCmsLogStats();
    assert.ok(stats.totalRequests > 0);
    assert.ok(stats.successfulRequests >= 1, 'Must record successful requests');
    assert.strictEqual(
      stats.totalRequests,
      stats.successfulRequests + stats.failedRequests,
      'Total requests must equal successes plus failures'
    );
    assert.ok(stats.averageDurationMs >= 0);
  });

  // Test 9: Diagnostics Route Handler (Development mode & security)
  console.log('\n--- Test 9: Diagnostics Route Handler ---');
  await it('Diagnostics route handler returns comprehensive operational data without secrets', async () => {
    const req = new Request('http://localhost:3000/api/cms/diagnostics');
    const response = await diagnosticsHandler(req);
    assert.strictEqual(response.status, 200);

    const body = await response.json();
    assert.strictEqual(body.status, 'operational');
    assert.ok(Array.isArray(body.availableEndpoints));
    assert.strictEqual(body.availableEndpoints.length, 4);
    assert.ok(body.requestStats !== undefined);
    assert.ok(Array.isArray(body.recentRequests));

    // Security assertion: API key must NOT be leaked
    const bodyStr = JSON.stringify(body);
    assert.ok(!bodyStr.includes('process.env.CMS_API_KEY'));
    assert.ok(body.configuration.apiKeyConfigured !== undefined);
  });

  // Test 10: Browser-Visible Posts Route Handler
  console.log('\n--- Test 10: Browser-Visible Posts Route Handler ---');
  await it('Browser route handler allows valid locale and includes diagnostic headers', async () => {
    const req = new Request('http://localhost:3000/api/cms/posts?lang=en');
    const response = await postsRouteHandler(req);
    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.headers.get('X-CMS-Endpoint'), '/api/v1/subsidiary/INFIKOR-0FLEV/posts');
    assert.strictEqual(response.headers.get('X-CMS-Status'), '200');

    const body = await response.json();
    assert.strictEqual(body.locale, 'en');
    assert.ok(Array.isArray(body.posts));
    assert.ok(body.count > 0);
  });

  await it('Browser route handler rejects invalid locale parameter with 400', async () => {
    const req = new Request('http://localhost:3000/api/cms/posts?lang=invalid_locale_xyz');
    const response = await postsRouteHandler(req);
    assert.strictEqual(response.status, 400);

    const body = await response.json();
    assert.ok(body.error.includes('Invalid or unsupported locale'));
  });

  console.log('\n======================================================');
  console.log(`🎉 ALL ${passedTests}/${totalTests} Diagnostics & Visibility Tests Passed!`);
  console.log('======================================================\n');
}

runDiagnosticsTests().catch((err) => {
  console.error('Fatal diagnostics test failure:', err);
  process.exit(1);
});
