'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { PageSection } from '@/types/cms';
import { getHeadingValue, getTextValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';

const HomeMap = dynamic(() => import('@/components/home/homeMap'), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[440px] bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#3F4083] border-t-transparent animate-spin" />
      </div>
    </div>
  ),
});

interface GlobalPresenceSectionProps {
  section: PageSection;
  locale?: SupportedLocale;
}

export function GlobalPresenceSection({ section, locale = 'en' }: GlobalPresenceSectionProps) {
  const t = getTranslations(locale);
  const heading = getHeadingValue(section, 'heading', '');
  const description = getTextValue(section, 'description', '');

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        {(heading || description) && (
          <div className="max-w-3xl mb-8 sm:mb-10 space-y-3 text-start">
            {heading && (
              <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-medium primary-text-color leading-[1.2]">
                {heading}
              </h2>
            )}
            {description && (
              <p className="text-base sm:text-lg text-[#334155] font-light leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Interactive World Map matching already-ui #map */}
        <div className="w-full bg-white overflow-hidden" aria-label={t.home.globalFootprint}>
          <HomeMap />
        </div>
      </Container>
    </section>
  );
}
