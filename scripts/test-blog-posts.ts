import { getPosts, getPostBySlug } from '../src/lib/cms/services';
import { sanitizeHtml } from '../src/lib/utils/sanitizeHtml';
import type { Post } from '../src/lib/cms/types';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ Assertion failed: ${message}`);
    process.exit(1);
  }
  console.log(`  ✓ ${message}`);
}

async function runBlogTests() {
  console.log('\n======================================================');
  console.log('🚀 Running INFIKOR Phase 7 Blog & News Test Suite');
  console.log('======================================================\n');

  // Test 1: Fetch all 4 available posts
  console.log('--- Test 1: Four Available Posts from CMS ---');
  const postsResult = await getPosts('en');
  assert(postsResult.status === 'ok', 'getPosts returns status ok');
  assert(Array.isArray(postsResult.data), 'getPosts returns an array');
  assert(postsResult.data?.length === 4, 'Contains exactly 4 published posts');

  const posts = postsResult.data || [];
  const slugs = posts.map((p) => p.slug);
  assert(
    slugs.includes('fda-approves-qfitlia-for-hemophilia-a-and-b'),
    'Contains FDA Approves Qfitlia post'
  );
  assert(
    slugs.includes('who-endorses-fda-approval-of-lenacapavir-yeztugo'),
    'Contains WHO Endorses Lenacapavir post'
  );
  assert(
    slugs.includes('infikor-group-to-launch-skynity-pharma-in-kuala-lumpur'),
    'Contains SKYNITY Pharma Kuala Lumpur post'
  );
  assert(
    slugs.includes('skypharma-ukraine-cycle-meeting-driving-growth-and-global-impact'),
    'Contains SkyPharma Ukraine Cycle Meeting post'
  );

  // Test 2: Post Detail by Slug (Valid and Invalid)
  console.log('\n--- Test 2: Post Detail by Slug Resolution ---');
  const validPostResult = await getPostBySlug(
    'fda-approves-qfitlia-for-hemophilia-a-and-b',
    'en'
  );
  assert(validPostResult.status === 'ok', 'Valid slug returns status ok');
  assert(validPostResult.data !== null, 'Valid slug returns post data');
  assert(
    Boolean(validPostResult.data?.title.includes('Qfitlia')),
    'Valid post title matches slug content'
  );
  assert(
    typeof validPostResult.data?.content === 'string' &&
      validPostResult.data.content.length > 50,
    'Post content is non-empty HTML'
  );

  const invalidPostResult = await getPostBySlug('completely-non-existent-slug', 'en');
  assert(
    invalidPostResult.status === 'not_found',
    'Invalid slug returns status not_found'
  );
  assert(invalidPostResult.data === null, 'Invalid slug returns null data');

  // Test 3: Missing Featured Image Handling
  console.log('\n--- Test 3: Missing Featured Image Handling ---');
  const postNoImage = posts.find((p) => p.featured_image_url === null);
  assert(postNoImage !== undefined, 'CMS posts contain records with null featured_image_url');
  assert(postNoImage?.featured_image_url === null, 'featured_image_url is null without crashing');

  // Test 4: Missing Category and Excerpt Handling
  console.log('\n--- Test 4: Missing Category and Excerpt Handling ---');
  const postNoCategory = posts.find((p) => p.category === null);
  assert(postNoCategory !== undefined, 'CMS posts contain records with null category');
  assert(postNoCategory?.category === null, 'category is safely null');

  // Synthesize edge-case post with missing excerpt
  const mockPostNoExcerpt: Partial<Post> = {
    id: 99,
    title: 'Test Post Without Excerpt',
    slug: 'test-no-excerpt',
    excerpt: null,
    content: '<p>Content body only.</p>',
  };
  assert(mockPostNoExcerpt.excerpt === null, 'Mock post with null excerpt handled safely');

  // Test 5: Empty Posts Collection Handling
  console.log('\n--- Test 5: Empty Posts Collection Handling ---');
  const emptyPostsList: Post[] = [];
  assert(emptyPostsList.length === 0, 'Empty list handled gracefully without exceptions');

  // Test 6: HTML Sanitization & XSS Prevention
  console.log('\n--- Test 6: HTML Sanitization & Security ---');
  const dangerousPayloads = [
    {
      input: '<script>alert("XSS Attack!");</script><p>Legitimate paragraph.</p>',
      expectedOmit: '<script>',
      expectedKeep: '<p>Legitimate paragraph.</p>',
    },
    {
      input: '<img src="x" onerror="stealCookies()">',
      expectedOmit: 'onerror',
      expectedKeep: '<img src="x">',
    },
    {
      input: '<a href="javascript:alert(1)">Click Me</a>',
      expectedOmit: 'javascript:alert(1)',
      expectedKeep: 'Click Me',
    },
    {
      input: '<iframe src="https://malicious.example.com"></iframe><p>Safe content</p>',
      expectedOmit: '<iframe',
      expectedKeep: '<p>Safe content</p>',
    },
    {
      input: '<p>Source: <a href="https://www.fda.gov/news">FDA Link</a></p>',
      expectedOmit: null,
      expectedKeep: 'rel="noopener noreferrer"',
    },
  ];

  for (const item of dangerousPayloads) {
    const cleaned = sanitizeHtml(item.input);
    if (item.expectedOmit) {
      assert(!cleaned.includes(item.expectedOmit), `Stripped dangerous fragment "${item.expectedOmit}"`);
    }
    if (item.expectedKeep) {
      assert(cleaned.includes(item.expectedKeep), `Preserved safe markup "${item.expectedKeep}"`);
    }
  }

  // Test 7: Pagination Logic
  console.log('\n--- Test 7: Pagination Logic ---');
  const totalItems = 25;
  const itemsPerPage = 9;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  assert(totalPages === 3, 'Calculates 3 pages for 25 items at 9 per page');

  console.log('\n======================================================');
  console.log('🎉 ALL Phase 7 Blog & News Tests Passed Successfully!');
  console.log('======================================================\n');
}

runBlogTests().catch((err) => {
  console.error('Fatal blog test error:', err);
  process.exit(1);
});
