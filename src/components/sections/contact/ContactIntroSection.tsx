import React from 'react';
import type { PageSection } from '@/types/cms';
import { getTextValue, getHeadingValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface ContactIntroSectionProps {
  section: PageSection;
  locale: SupportedLocale;
  allSections?: PageSection[];
}

// In already-ui/contact-us.html, the narrative intro and contact details are integrated
// into a unified 2-column layout beside the contact form. If ContactInformationSection
// is present, it handles this layout. Otherwise, this component renders the standalone intro.
export function ContactIntroSection({
  section,
  locale,
  allSections,
}: ContactIntroSectionProps) {
  const hasInfoSection = allSections?.some((s) => {
    const key = getTextValue(s, 'section_key', '').toLowerCase();
    return key.includes('contact_information') || s.type === 'contact-information';
  });

  if (hasInfoSection) {
    return null;
  }

  const eyebrow = getTextValue(section, 'eyebrow', '');
  const heading = getHeadingValue(section, 'heading', '');
  const description = getTextValue(section, 'description', '');

  if (!heading && !description) {
    return null;
  }

  return (
    <section className="w-full pt-12 pb-6 sm:pt-16 sm:pb-8 bg-white border-b border-[#E2E8F0]/60">
      <Container size="default">
        <div className="max-w-3xl text-start">
          {eyebrow && (
            <h5 className="font-1 text-sm sm:text-base font-medium text-[#575757] uppercase tracking-wider mb-2">
              {eyebrow}
            </h5>
          )}
          {heading && (
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal primary-text-color leading-[1.2] mb-4">
              {heading}
            </h2>
          )}
          {description && (
            <p className="text-base sm:text-lg text-[#212529] font-normal leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
