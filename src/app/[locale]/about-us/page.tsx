import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage } from '@/lib/cms/services';
import { constructMetadata } from '@/lib/seo/metadata';
import { SectionRenderer } from '@/components/sections/SectionRenderer';
import { ErrorState } from '@/components/ui/ErrorState';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { InnerBanner } from '@/components/layout/InnerBanner';
import { LanguageFallbackNotice } from '@/components/layout/LanguageFallbackNotice';
import { StructuredDataScript } from '@/lib/seo/structuredData';
import {
  isValidLocale,
  DEFAULT_LOCALE,
  type SupportedLocale,
} from '@/config/constants';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? (locale as SupportedLocale) : DEFAULT_LOCALE;

  const result = await getPage('about-us', validLocale);
  const seo = result.data?.seo;

  return constructMetadata(
    seo,
    'About Us | INFIKOR Holdings - Healthcare Investment & Leadership',
    { subpath: `/${validLocale}/about-us` }
  );
}

export default async function AboutUsPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;

  // Fetch CMS About Us Page (returns live CMS API or verified local fixture)
  const result = await getPage('about-us', validLocale);

  if (!result.data || result.status === 'error') {
    return (
      <SectionWrapper variant="surface" spacing="lg">
        <Container size="default">
          <ErrorState
            title="Unable to Load About Us Page"
            message={result.error || 'The page content could not be retrieved from the CMS.'}
            homeHref={`/${validLocale}`}
          />
        </Container>
      </SectionWrapper>
    );
  }

  const { sections, seo } = result.data;

  return (
    <div>
      {/* Deduplicated & Validated JSON-LD Schemas */}
      <StructuredDataScript schemas={seo?.structured_data} />

      {/* Language Fallback Notice */}
      <LanguageFallbackNotice
        meta={result.data ? { content_language: 'en', is_fallback: validLocale !== DEFAULT_LOCALE } : null}
        currentLocale={validLocale}
      />

      {/* Inner Banner matching already-ui */}
      <InnerBanner title="About Us" bgImage="/img/banner01.jpg" />

      {/* Dynamic CMS Sections Renderer */}
      <SectionRenderer sections={sections} locale={validLocale} />
    </div>
  );
}
