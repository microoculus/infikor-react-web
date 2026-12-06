/**
 * INFIKOR CMS API Response Fixtures
 * Sourced from actual verified responses (HTTP 200) from https://cms.infikor.com
 * Marked strictly as DEVELOPMENT / TEST / FALLBACK DATA
 */

import subsidiaryFixture from './subsidiary.json';
import seoFixture from './seo.json';
import pageHomeFixture from './page-home.json';
import pageAboutUsFixture from './page-about-us.json';
import pageSubsidiariesFixture from './page-subsidiaries.json';
import pageContactUsFixture from './page-contact-us.json';
import postsFixture from './posts.json';

export const IS_FIXTURE_DATA = true as const;

export const CMS_FIXTURES = {
  subsidiary: subsidiaryFixture,
  seo: seoFixture,
  pages: {
    home: pageHomeFixture,
    'about-us': pageAboutUsFixture,
    subsidiaries: pageSubsidiariesFixture,
    'contact-us': pageContactUsFixture,
  },
  posts: postsFixture,
} as const;

export type CmsFixtureKey = keyof typeof CMS_FIXTURES.pages;
