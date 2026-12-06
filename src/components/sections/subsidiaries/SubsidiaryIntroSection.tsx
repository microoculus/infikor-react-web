import React from 'react';
import type { PageSection } from '@/types/cms';
import { getTextValue, getHeadingValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface SubsidiaryIntroSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export function SubsidiaryIntroSection({ section }: SubsidiaryIntroSectionProps) {
  const heading = getHeadingValue(section, 'heading', '');
  const description = getTextValue(section, 'description', '');

  if (!description && !heading) {
    return null;
  }

  return (
    <section className="w-full pt-12 pb-4 sm:pt-16 sm:pb-6 bg-white border-b border-[#E2E8F0]/60">
      <Container size="default">
        <div className="max-w-3xl text-start">
          {heading && heading.toLowerCase() !== 'our subsidiaries' && (
            <h2 className="secondary-font text-2xl sm:text-3xl font-medium text-[#06060B] mb-3 leading-snug">
              {heading}
            </h2>
          )}
          {description && (
            <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
