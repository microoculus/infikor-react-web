'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import {
  getTextValue,
  getHeadingValue,
  getImageValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface AboutIntroSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export function AboutIntroSection({ section }: AboutIntroSectionProps) {
  const eyebrow = getTextValue(section, 'eyebrow', 'Who We Are');
  const heading = getHeadingValue(
    section,
    'heading',
    'Your Strategic Partner in Health & Pharma Investments'
  );
  const description = getTextValue(
    section,
    'description',
    'INFIKOR Holdings functions as the parent company for a portfolio of pharmaceutical and healthcare enterprises across India, GCC countries, Ukraine, Uzbekistan, Moldova, Malaysia, and French Speaking Africa. The group was established to create a central hub for investment, strategic guidance, and operational support for our high-performing entities.'
  );
  const supportingDescription = getTextValue(
    section,
    'supporting_description',
    'Today, INFIKOR functions as a strategic growth engine that drives investment, fosters innovation, and enables operational synergy across our subsidiaries. Together, we aim to transform healthcare systems and improve access to world-class medical solutions.'
  );
  const cmsImage = getImageValue(section, 'image');
  const displayImage = cmsImage || '/img/img-1.jpg';
  const isRemote = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left Column: Image matching already-ui */}
          <div className="md:col-span-6 hidden md:block">
            <div className="relative w-full aspect-4/3 rounded-none overflow-hidden">
              <Image
                src={displayImage}
                alt={heading}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
                priority
                unoptimized={isRemote}
              />
            </div>
          </div>

          {/* Right Column: Narrative Content matching already-ui */}
          <div className="md:col-span-6 space-y-4 sm:space-y-5">
            {eyebrow && (
              <h5 className="font-1 text-sm sm:text-base font-medium text-[#575757] uppercase tracking-wider mb-2">
                {eyebrow}
              </h5>
            )}

            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal primary-text-color leading-[1.2] mb-4">
              {heading}
            </h2>

            <p className="text-base sm:text-lg lg:text-[1.25rem] text-[#212529] font-normal leading-relaxed">
              {description}
            </p>

            {supportingDescription && (
              <p className="text-sm sm:text-base text-[#575757] font-normal leading-relaxed">
                {supportingDescription}
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
