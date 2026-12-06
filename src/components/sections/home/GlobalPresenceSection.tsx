'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import type { PageSection } from '@/types/cms';
import { getHeadingValue, getRepeaterValue, getTextValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Globe, MapPin, Search } from 'lucide-react';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';

const HomeMap = dynamic(() => import('@/components/home/homeMap'), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[500px] bg-slate-50 rounded-lg border border-slate-200/60 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#3F4083] border-t-transparent animate-spin" />
        <span className="text-xs text-slate-400 font-medium tracking-wide">Loading interactive map...</span>
      </div>
    </div>
  ),
});

interface GlobalPresenceSectionProps {
  section: PageSection;
  locale?: SupportedLocale;
}

const DEFAULT_COUNTRIES = [
  'UAE', 'Bahrain', 'Qatar', 'India', 'Malaysia', 'Ukraine', 'Moldova',
  'Georgia', 'Azerbaijan', 'Uzbekistan', 'Turkmenistan', 'Tajikistan',
  'Kyrgyzstan', 'Senegal', 'Ivory Coast', 'Mali', 'Niger', 'Benin',
  'Togo', 'Cameroon', 'Ghana',
];

export function GlobalPresenceSection({ section, locale = 'en' }: GlobalPresenceSectionProps) {
  const t = getTranslations(locale);
  const heading = getHeadingValue(section, 'heading', 'International presence');
  const rawCountries = getRepeaterValue<string>(section, 'countries', []);
  const cmsCountries = rawCountries.length > 0 ? rawCountries : DEFAULT_COUNTRIES;
  const description = getTextValue(
    section,
    'description',
    `Operating across ${cmsCountries.length} countries spanning the GCC, Eastern Europe, Central Asia, South Asia, Southeast Asia, and West Africa.`
  );

  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return cmsCountries;
    return cmsCountries.filter((c) =>
      c.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );
  }, [cmsCountries, searchQuery]);

  return (
    <SectionWrapper variant="surface" spacing="lg" className="border-b border-[#E2E8F0]">
      <Container size="default">
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow={t.home.globalFootprint}
              title={heading}
              description={description}
            />

            {/* Quick Country Search */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.filterCountryPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#141724] placeholder:text-[#94A3B8] focus:border-[#3F4083] focus:ring-2 focus:ring-[#3F4083]/20 focus:outline-hidden transition-colors"
                aria-label={t.home.filterCountryPlaceholder}
              />
            </div>
          </div>

          {/* World Map Presentation */}
          <div className="bg-white rounded-lg border border-[#E2E8F0] p-4 sm:p-6 shadow-xs overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9] mb-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3F4083]">
                <Globe className="w-4 h-4" />
                <span>{t.home.operatingHubs}</span>
              </div>
              <span className="text-xs text-[#64748B] font-mono">
                {cmsCountries.length} {t.home.activeTerritories}
              </span>
            </div>

            <div className="w-full overflow-x-auto">
              <HomeMap />
            </div>
          </div>

          {/* Countries Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">
              {t.home.confirmedLocations} ({filteredCountries.length})
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {filteredCountries.map((country, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-3 rounded-md bg-white border border-[#E2E8F0] hover:border-[#3F4083] hover:shadow-2xs transition-all text-xs font-medium text-[#141724]"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#3F4083] shrink-0" />
                  <span className="truncate">{country}</span>
                </div>
              ))}
              {filteredCountries.length === 0 && (
                <div className="col-span-full py-6 text-center text-sm text-[#64748B]">
                  {t.home.noMatchingLocations} &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
