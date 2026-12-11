import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPage } from '@/lib/cms/services';
import { constructMetadata } from '@/lib/seo/metadata';
import { getImageValue, getTextValue } from '@/lib/cms/normalizer';
import { InnerBanner } from '@/components/layout/InnerBanner';
import { LanguageFallbackNotice } from '@/components/layout/LanguageFallbackNotice';
import { ErrorState } from '@/components/ui/ErrorState';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { StructuredDataScript } from '@/lib/seo/structuredData';
import { SubsidiaryDetailSection } from '@/components/sections/subsidiaries/SubsidiaryDetailSection';
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  isValidLocale,
  type SupportedLocale,
} from '@/config/constants';

const SUBSIDIARY_PAGE_SLUGS = [
  'sance-sky-scientific',
  'skynity-pharma',
  'sance-steriles',
  'blooming',
  'gydan-lifescience',
  'llc-solutions',
  'skymed-pharma',
  'aice-healthcare',
  'sky-pharma',
] as const;

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== 'true') {
    return [];
  }
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of SUPPORTED_LOCALES) {
    for (const slug of SUBSIDIARY_PAGE_SLUGS) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale = isValidLocale(locale) ? (locale as SupportedLocale) : DEFAULT_LOCALE;

  if (!(SUBSIDIARY_PAGE_SLUGS as readonly string[]).includes(slug)) {
    return {};
  }

  const result = await getPage(slug, validLocale);
  const seo = result.data?.seo;
  const fallbackTitle = result.data?.page?.title || slug.replace(/-/g, ' ');

  return constructMetadata(seo, fallbackTitle, { subpath: `/${validLocale}/${slug}` });
}

export default async function SubsidiarySlugPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  if (!(SUBSIDIARY_PAGE_SLUGS as readonly string[]).includes(slug)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;
  const result = await getPage(slug, validLocale);

  if (!result.data || result.status === 'error') {
    return (
      <SectionWrapper variant="surface" spacing="lg">
        <Container size="default">
          <ErrorState
            title="Unable to Load Subsidiary Page"
            message={result.error || 'The subsidiary page could not be retrieved from the CMS.'}
            homeHref={`/${validLocale}`}
          />
        </Container>
      </SectionWrapper>
    );
  }

  const { sections, seo, page } = result.data;
  const bannerSection = sections.find(
    (s) => getTextValue(s, 'section_key', '') === 'company_banner' || s.type === 'company-banner'
  );
  const bannerTitle =
    getTextValue(bannerSection, 'company_name', '') || page?.title || slug;
  const bannerImage =
    getImageValue(bannerSection, 'background_image') || '/img/banner02.jpg';
  const textDirection =
    result.meta?.text_direction || LOCALE_LABELS[validLocale]?.dir || 'ltr';

  return (
    <div dir={textDirection}>
      <StructuredDataScript schemas={seo?.structured_data} />

      <InnerBanner
        title={bannerTitle}
        bgImage={bannerImage}
      />

      <LanguageFallbackNotice meta={result.meta} currentLocale={validLocale} />

      <SubsidiaryDetailSection
        slug={slug}
        pageTitle={bannerTitle}
        sections={sections}
        locale={validLocale}
      />
    </div>
  );
}
