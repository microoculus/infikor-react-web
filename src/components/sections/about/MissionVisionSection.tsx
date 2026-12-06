'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import { getTextValue, getHeadingValue, getRepeaterValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface MissionVisionSectionProps {
  section: PageSection;
  locale: SupportedLocale;
  allSections?: PageSection[];
}

interface ValueItem {
  name?: string;
  title?: string;
  description?: string;
  icon?: string;
  [key: string]: unknown;
}

const DEFAULT_VALUES: ValueItem[] = [
  {
    name: 'Strategic Focus',
    description:
      'We invest with intention, aligning every decision with long-term goals and sustainable growth trajectories across the pharmaceutical sector.',
    icon: '/img/target-icon.svg',
  },
  {
    name: 'Operational Simplicity',
    description:
      'We believe that clarity drives performance. Our role is to streamline and support our businesses so they can focus on delivering impact.',
    icon: '/img/simplicity-icon.svg',
  },
  {
    name: 'Integrity',
    description:
      'We uphold the highest standards of ethics, accountability, and transparency across all companies and markets we engage with.',
    icon: '/img/integrity-icon.svg',
  },
  {
    name: 'Collaboration',
    description:
      'We create synergy across our portfolio, fostering a culture of shared learning and unified direction.',
    icon: '/img/handshake-icon.svg',
  },
  {
    name: 'Diversity & Growth',
    description:
      'We’re building a broad, balanced portfolio by consistently expanding to new regions, treatment areas, and technologies to meet the evolving needs of global healthcare',
    icon: '/img/growth-icon.svg',
  },
];

const VALUE_ICONS: Record<string, string> = {
  'strategic focus': '/img/target-icon.svg',
  'operational simplicity': '/img/simplicity-icon.svg',
  integrity: '/img/integrity-icon.svg',
  collaboration: '/img/handshake-icon.svg',
  'diversity & growth': '/img/growth-icon.svg',
  'diversity and growth': '/img/growth-icon.svg',
};

export function MissionVisionSection({
  section,
  allSections,
}: MissionVisionSectionProps) {
  const heading = getHeadingValue(
    section,
    'heading',
    'Vision for Tomorrow, Mission for Today'
  );
  const missionHeading = getTextValue(section, 'mission_heading', 'Our Mission');
  const missionText = getTextValue(
    section,
    'mission',
    'To strategically invest in and empower pharmaceutical and healthcare companies, fostering innovation, operational excellence, and global impact.'
  );
  const visionHeading = getTextValue(section, 'vision_heading', 'Our Vision');
  const visionText = getTextValue(
    section,
    'vision',
    'To build a global portfolio of pioneering pharmaceutical ventures driven by investment excellence, strong governance, and strategic growth.'
  );

  // Check if company_values section exists in allSections
  const valuesSection = allSections?.find(
    (s) => getTextValue(s, 'section_key') === 'company_values'
  );
  const rawValues = valuesSection
    ? getRepeaterValue<ValueItem>(valuesSection, 'items', DEFAULT_VALUES)
    : DEFAULT_VALUES;

  const valuesHeading = valuesSection
    ? getHeadingValue(valuesSection, 'heading', 'Our Values')
    : 'Our Values';

  const values = rawValues.length > 0 ? rawValues : DEFAULT_VALUES;

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 primary-bg-color text-white">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Vision & Mission matching already-ui */}
          <div className="lg:col-span-6 space-y-6 lg:pe-6">
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal text-white leading-[1.2] mb-6">
              {heading}
            </h2>

            <div className="space-y-2">
              <h5 className="font-1 text-base sm:text-lg font-medium text-white mb-2">
                {missionHeading}
              </h5>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                {missionText}
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <h5 className="font-1 text-base sm:text-lg font-medium text-white mb-2">
                {visionHeading}
              </h5>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                {visionText}
              </p>
            </div>
          </div>

          {/* Right Column: Values matching already-ui */}
          <div className="lg:col-span-6 space-y-6">
            <h5 className="font-1 text-base sm:text-lg font-medium text-white mb-4">
              {valuesHeading}
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {values.map((val, idx) => {
                const name = val.name || val.title || `Value ${idx + 1}`;
                const desc = val.description || '';
                const icon =
                  VALUE_ICONS[name.toLowerCase().trim()] ||
                  val.icon ||
                  '/img/target-icon.svg';

                return (
                  <div key={idx} className="flex items-start text-start">
                    <div className="relative w-10 h-10 shrink-0 me-3.5 mt-0.5">
                      <Image
                        src={icon}
                        alt={name}
                        width={42}
                        height={42}
                        className="w-full h-auto object-contain brightness-0 invert"
                      />
                    </div>
                    <div>
                      <h6 className="font-1 text-sm sm:text-base font-semibold text-white mb-1.5">
                        {name}
                      </h6>
                      <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed mb-0 font-light">
                        {desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
