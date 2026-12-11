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
  LOCALE_LABELS,
  type SupportedLocale,
} from '@/config/constants';
import { getTranslations } from '@/config/i18n';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? (locale as SupportedLocale) : DEFAULT_LOCALE;

  const result = await getPage('contact-us', validLocale);
  const seo = result.data?.seo;

  return constructMetadata(
    seo,
    'Contact Us | INFIKOR Holdings - Strategic Engagement & Inquiries',
    { subpath: `/${validLocale}/contact-us` }
  );
}

export default async function ContactUsPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;

  // Retrieve CMS Contact Us page (returns network data or verified fixture)
  const result = await getPage('contact-us', validLocale);

  if (!result.data || result.status === 'error') {
    return (
      <SectionWrapper variant="surface" spacing="lg">
        <Container size="default">
          <ErrorState
            title="Unable to Load Contact Page"
            message={result.error || 'The contact page content could not be retrieved from the CMS.'}
            homeHref={`/${validLocale}`}
          />
        </Container>
      </SectionWrapper>
    );
  }

  const { sections, seo } = result.data;
  const t = getTranslations(validLocale);
  const useLocalizedStatic =
    validLocale !== DEFAULT_LOCALE &&
    (result.source === 'fixture' || result.meta?.is_fallback === true);
  const pageTitle = useLocalizedStatic
    ? t.contact.pageTitle
    : result.data.page?.title || t.contact.pageTitle;
  const textDirection = result.meta?.text_direction || LOCALE_LABELS[validLocale]?.dir || 'ltr';

  return (
    <div dir={textDirection} className="w-full">
      {/* Deduplicated & Validated JSON-LD Schemas */}
      <StructuredDataScript schemas={seo?.structured_data} />

      {/* Language Fallback Notice */}
      <LanguageFallbackNotice
        meta={result.meta || (result.data ? { content_language: 'en', is_fallback: validLocale !== DEFAULT_LOCALE, text_direction: textDirection } : null)}
        currentLocale={validLocale}
      />

      {/* Inner Banner matching already-ui and dynamic API title */}
      <InnerBanner title={pageTitle} bgImage="/img/banner04.jpg" />

      {/* Dynamic CMS Sections Renderer */}
      <SectionRenderer sections={sections} locale={validLocale} />
    </div>
  );
}
