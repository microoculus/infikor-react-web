'use client';

import React from 'react';
import type { PageSection, SubsidiaryDirectoryConfig, SubsidiaryRecord } from '@/types/cms';
import { getHeadingValue, getJsonValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SubsidiaryCard } from './SubsidiaryCard';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations, getLocalizedSubsidiaryText } from '@/config/i18n';

interface SubsidiaryDirectorySectionProps {
  section: PageSection;
  locale: SupportedLocale;
  initialRecords?: SubsidiaryRecord[];
}

const VERIFIED_DIRECTORY_SUBSIDIARIES: SubsidiaryRecord[] = [
  {
    id: 1,
    name: 'Sky Pharma',
    slug: 'sky-pharma',
    domain: 'skypharma.com',
    location: 'Dubai, UAE',
    description: 'Pharmaceutical sales & marketing, logistics, regulatory affairs, licensing.',
    logo_url: '/img/sky.jpg',
    detail_url: '/sky-pharma',
  },
  {
    id: 2,
    name: 'AICE Healthcare',
    slug: 'aice-healthcare',
    domain: 'aicehealthcare.com',
    location: 'Bangalore, India',
    description: 'Eye care support services, practice development, behavioural insights for eye care professionals.',
    logo_url: '/img/aice.jpg',
    detail_url: '/aice-healthcare',
  },
  {
    id: 3,
    name: 'Skymed Pharma',
    slug: 'skymed-pharma',
    domain: 'skymedpharma.com',
    location: 'Dubai, UAE',
    description: 'Regulatory strategy, licensing, CIS and GCC region distribution.',
    logo_url: '/img/sky-med.jpg',
    detail_url: '/skymed-pharma',
  },
  {
    id: 4,
    name: 'LLC Solutions',
    slug: 'llc-solutions',
    domain: 'solutionsukraine.com',
    location: 'Ukraine',
    description: 'Pharmaceutical support services and operational consulting in Ukraine.',
    logo_url: '/img/solutions.jpg',
    detail_url: '/llc-solutions',
  },
  {
    id: 5,
    name: 'Gydan Lifescience Pvt. Ltd.',
    slug: 'gydan-lifescience',
    domain: '',
    location: 'India',
    description: 'Development, manufacturing, and marketing of generic pharmaceuticals.',
    logo_url: '/img/gydan.jpg',
    detail_url: '/gydan-lifescience',
  },
  {
    id: 6,
    name: 'Blooming',
    slug: 'blooming',
    domain: '',
    location: 'Ukraine',
    description: 'Sales and marketing of medical devices and nutraceuticals.',
    logo_url: '/img/blooming.jpg',
    detail_url: '/blooming',
  },
  {
    id: 7,
    name: 'Sance Steriles Pvt. Ltd.',
    slug: 'sance-steriles',
    domain: '',
    location: 'India',
    description: 'Sterile medicine manufacturing, import/export of healthcare products.',
    logo_url: '/img/sance.jpg',
    detail_url: '/sance-steriles',
  },
  {
    id: 8,
    name: 'Skynity Pharma Sdn. Bhd.',
    slug: 'skynity-pharma',
    domain: '',
    location: 'Malaysia',
    description: 'Pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing.',
    logo_url: '/img/skynity.jpg',
    detail_url: '/skynity-pharma',
  },
  {
    id: 9,
    name: 'Sance Sky Scientific',
    slug: 'sance-sky-scientific',
    domain: '',
    location: 'GCC',
    description: 'Sance Scientific Office marks a key milestone in our GCC expansion strategy, strengthening our presence and infrastructure across the UAE, Bahrain, Qatar, and Oman.',
    logo_url: '/img/sance-sky.jpg',
    detail_url: '/sance-sky-scientific',
  },
  {
    id: 10,
    name: 'Skynity Lifesciences',
    slug: 'skynity-life-scince',
    domain: '',
    location: 'Dubai',
    description: 'Skynity Life Sciences, based in Dubai, UAE, is a strategic arm of the INFIKOR Group, overseeing the company’s retail and tender pharmaceutical operations across French-speaking Africa.',
    logo_url: '/img/skynity-life-scince.jpg',
    detail_url: '/skynity-life-scince.html',
  },
];

export function SubsidiaryDirectorySection({
  section,
  locale,
  initialRecords,
}: SubsidiaryDirectorySectionProps) {
  const t = getTranslations(locale);
  const heading = getHeadingValue(section, 'heading', t.subsidiaries.directoryHeading);
  const sourceConfig = getJsonValue<SubsidiaryDirectoryConfig>(section, 'source', {
    path: '/api/subsidiaries?per_page=15',
    authentication: 'legacy_hmac',
    exclude_subsidiary_id: 1,
    detail_url_pattern: 'https://infikor.com/{slug}.html',
    read_more_label: t.subsidiaries.readMore,
  });

  const rawRecords =
    initialRecords && initialRecords.length > 0
      ? initialRecords
      : VERIFIED_DIRECTORY_SUBSIDIARIES;

  const records = rawRecords.map((rec) => {
    const localized = getLocalizedSubsidiaryText(rec.slug, locale);
    if (!localized) return rec;
    return {
      ...rec,
      location: localized.location,
      description: localized.description,
    };
  });

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-white">
      <Container size="default">
        {heading && (
          <div className="mb-8 sm:mb-10 text-start">
            <h2 className="secondary-font text-2xl sm:text-3xl font-medium text-[#06060B] mb-0 leading-snug">
              {heading}
            </h2>
          </div>
        )}
        {/* 4-column responsive grid matching already-ui row gy-5 / col-6 col-md-4 col-lg-3 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {records.map((record) => (
            <SubsidiaryCard
              key={record.id}
              record={record}
              readMoreLabel={sourceConfig?.read_more_label || 'Read more'}
              locale={locale}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
