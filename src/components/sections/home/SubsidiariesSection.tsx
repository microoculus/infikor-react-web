'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import {
  getHeadingValue,
  getTextValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SlickSlider } from '@/components/ui/SlickSlider';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations, getLocalizedSubsidiaryText } from '@/config/i18n';

interface SubsidiaryCardItem {
  id: number;
  name: string;
  slug: string;
  location: string;
  description: string;
  domain: string;
  image: string;
}

const ALL_SUBSIDIARIES: SubsidiaryCardItem[] = [
  {
    id: 1,
    name: 'Sky Pharma',
    slug: 'sky-pharma',
    location: 'Dubai, UAE',
    description: 'Pharmaceutical sales & marketing, logistics, regulatory affairs, licensing.',
    domain: 'skypharma.com',
    image: '/img/subsidiaries/sky.jpg',
  },
  {
    id: 2,
    name: 'AICE Healthcare',
    slug: 'aice-healthcare',
    location: 'Bangalore, India',
    description: 'Eye care support services, practice development, behavioural insights for eye care professionals.',
    domain: 'aicehealthcare.com',
    image: '/img/subsidiaries/aice.jpg',
  },
  {
    id: 3,
    name: 'Skymed Pharma',
    slug: 'skymed-pharma',
    location: 'Dubai, UAE',
    description: 'Regulatory strategy, licensing, CIS and GCC region distribution.',
    domain: 'skymedpharma.com',
    image: '/img/subsidiaries/sky-med.jpg',
  },
  {
    id: 4,
    name: 'LLC Solutions',
    slug: 'llc-solutions',
    location: 'Ukraine',
    description: 'Pharmaceutical support services and operational consulting in Ukraine.',
    domain: 'solutionsukraine.com',
    image: '/img/subsidiaries/solutions.jpg',
  },
  {
    id: 5,
    name: 'Gydan Lifescience Pvt. Ltd.',
    slug: 'gydan-lifescience',
    location: 'India',
    description: 'Development, manufacturing, and marketing of generic pharmaceuticals.',
    domain: '',
    image: '/img/subsidiaries/gydan.jpg',
  },
  {
    id: 6,
    name: 'Blooming',
    slug: 'blooming',
    location: 'Ukraine',
    description: 'Sales and marketing of medical devices and nutraceuticals.',
    domain: '',
    image: '/img/subsidiaries/blooming.jpg',
  },
  {
    id: 7,
    name: 'Sance Steriles Pvt. Ltd.',
    slug: 'sance-steriles',
    location: 'India',
    description: 'Sterile medicine manufacturing, import/export of healthcare products.',
    domain: '',
    image: '/img/subsidiaries/sance.jpg',
  },
  {
    id: 8,
    name: 'Skynity Pharma Sdn. Bhd.',
    slug: 'skynity-pharma',
    location: 'Malaysia',
    description: 'Pharmaceutical sales and marketing, logistics, regulatory affairs, and licensing.',
    domain: '',
    image: '/img/subsidiaries/skynity.jpg',
  },
  {
    id: 9,
    name: 'Skynity Lifesciences',
    slug: 'skynity-life-scince',
    location: 'Dubai',
    description: 'Skynity Life Sciences, based in Dubai, UAE, is a strategic arm of the INFIKOR Group, overseeing the company’s retail and tender pharmaceutical operations across French-speaking Africa.',
    domain: '',
    image: '/img/subsidiaries/skynity-life-scince.jpg',
  },
  {
    id: 10,
    name: 'Sance Sky Scientific',
    slug: 'sance-sky-scientific',
    location: 'GCC',
    description: 'Sance Scientific Office marks a key milestone in our GCC expansion strategy, strengthening our presence and infrastructure across the UAE, Bahrain, Qatar, and Oman.',
    domain: '',
    image: '/img/subsidiaries/sance-sky.jpg',
  },
];

interface SubsidiariesSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export function SubsidiariesSection({ section, locale }: SubsidiariesSectionProps) {
  const t = getTranslations(locale);
  const eyebrow = getTextValue(section, 'section_label', t.home.subsidiaries);
  const heading = getHeadingValue(section, 'heading', t.home.subsidiariesHeading);
  const description = getTextValue(
    section,
    'description',
    t.home.subsidiariesDescription
  );

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        {/* Header Row: Clean 2 columns without misplaced buttons */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-end mb-10 sm:mb-12">
          <div className="md:col-span-6 space-y-2">
            <h5 className="text-sm sm:text-base font-medium text-[#475569] uppercase tracking-wider">
              {eyebrow || t.home.subsidiaries}
            </h5>
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-medium primary-text-color leading-[1.2]">
              {heading || 'Our Subsidiary Companies'}
            </h2>
          </div>
          <div className="md:col-span-6">
            <p className="text-base sm:text-lg text-[#334155] font-light leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Subsidiaries Slider with exact 24% arrow placing (centered over images) & ZERO scrollbars */}
        <div className="relative">
          <SlickSlider
            slidesToShow={{ desktop: 4, tablet: 3, mobile: 2 }}
            arrowTop="24%"
            slidePaddingPx={15}
            autoplay
            autoplaySpeed={2500}
          >
            {ALL_SUBSIDIARIES.map((sub) => {
              const localized = getLocalizedSubsidiaryText(sub.slug, locale);
              const cardHref =
                sub.slug === 'skynity-life-scince'
                  ? `/${locale}/subsidiaries`
                  : `/${locale}/${sub.slug}`;
              return (
              <div key={sub.id} className="w-full bg-transparent border-0 select-none flex flex-col">
                {/* Card Image */}
                <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100">
                  <Link href={cardHref} className="relative block w-full h-full">
                    <Image
                      src={sub.image}
                      alt={sub.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      unoptimized={sub.image.startsWith('http://') || sub.image.startsWith('https://')}
                      className="object-cover object-center hover:opacity-95 transition-opacity"
                    />
                  </Link>
                </div>

                {/* Card Body matching .card-item-1 */}
                <div className="pt-5 flex flex-col space-y-1 text-start">
                  <Link href={cardHref}>
                    <h5 className="secondary-font text-lg font-medium primary-text-color hover:underline leading-snug">
                      {sub.name}
                    </h5>
                  </Link>
                  <p className="text-sm text-[#6c757d] mb-0">
                    {localized?.location || sub.location}
                  </p>
                  <p className="text-xs font-medium text-[#212529] leading-snug line-clamp-3 my-1">
                    {localized?.description || sub.description}
                  </p>
                  {sub.domain && (
                    <a
                      href={`https://${sub.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#3F4083] hover:underline pt-1 inline-block"
                    >
                      {sub.domain}
                    </a>
                  )}
                </div>
              </div>
              );
            })}
          </SlickSlider>
        </div>
      </Container>
    </section>
  );
}
