'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { PageSection } from '@/types/cms';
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

export function GlobalPresenceSection({ section: _section, locale = 'en' }: GlobalPresenceSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="w-full py-10 sm:py-14 lg:py-16 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        {/* Interactive World Map matching already-ui #map (no title/subtitle above map) */}
        <div className="w-full bg-white overflow-hidden" aria-label={t.home.globalFootprint}>
          <HomeMap />
        </div>
      </Container>
    </section>
  );
}
