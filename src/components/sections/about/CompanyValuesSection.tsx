'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import { getHeadingValue, getRepeaterValue, getTextValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface CompanyValuesSectionProps {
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

export function CompanyValuesSection({ section, allSections }: CompanyValuesSectionProps) {
  // If mission_vision is present in the page, it is rendered in unified layout
  const hasMissionVision = allSections?.some(
    (s) => getTextValue(s, 'section_key') === 'mission_vision'
  );
  if (hasMissionVision) {
    return null;
  }

  const heading = getHeadingValue(section, 'heading', 'Our Values');
  const items = getRepeaterValue<ValueItem>(section, 'items', DEFAULT_VALUES);
  const values = items.length > 0 ? items : DEFAULT_VALUES;

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 primary-bg-color text-white">
      <Container size="default">
        <h5 className="font-1 text-base sm:text-lg font-medium text-white mb-6">
          {heading}
        </h5>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {values.map((val, idx) => {
            const name = val.name || val.title || `Value ${idx + 1}`;
            const desc = val.description || '';
            const icon =
              VALUE_ICONS[name.toLowerCase().trim()] || val.icon || '/img/target-icon.svg';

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
      </Container>
    </section>
  );
}
