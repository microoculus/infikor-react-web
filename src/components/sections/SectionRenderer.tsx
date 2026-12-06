import React from 'react';
import type { PageSection } from '@/types/cms';
import { getTextValue } from '@/lib/cms/normalizer';
import type { SupportedLocale } from '@/config/constants';

import { HeroSection } from './home/HeroSection';
import { StatsSection } from './home/StatsSection';
import { FocusAreaSection } from './home/FocusAreaSection';
import { BenefitsSection } from './home/BenefitsSection';
import { SubsidiariesSection } from './home/SubsidiariesSection';
import { GlobalPresenceSection } from './home/GlobalPresenceSection';
import { BlogListSection } from './home/BlogListSection';
import { CtaSection } from './home/CtaSection';
import { FooterIntroSection } from './home/FooterIntroSection';

import {
  AboutIntroSection,
  MissionVisionSection,
  CompanyValuesSection,
  LeadershipSection,
} from './about';

import {
  SubsidiaryIntroSection,
  SubsidiaryDirectorySection,
} from './subsidiaries';

import {
  ContactIntroSection,
  ContactInformationSection,
} from './contact';

interface SectionRendererProps {
  sections: PageSection[];
  locale: SupportedLocale;
}

// Registry mapped by specific section_key
const SECTION_KEY_REGISTRY: Record<
  string,
  React.ComponentType<{ section: PageSection; locale: SupportedLocale }>
> = {
  // Homepage Sections (matches already-ui/index.html)
  hero_about: HeroSection,
  company_statistics: StatsSection,
  focus_areas: FocusAreaSection,
  why_infikor: BenefitsSection,
  subsidiaries: SubsidiariesSection,
  global_presence: GlobalPresenceSection,
  latest_updates: BlogListSection,
  // Note: 'contact_cta' and 'footer_introduction' are excluded from page body
  // to maintain 1:1 parity with already-ui/index.html (where latest_updates transitions directly to footer)

  // About Us Page Sections
  about_intro: AboutIntroSection,
  mission_vision: MissionVisionSection,
  company_values: CompanyValuesSection,
  leadership: LeadershipSection,

  // Subsidiaries Directory Page Sections
  subsidiaries_intro: SubsidiaryIntroSection,
  subsidiary_directory: SubsidiaryDirectorySection,

  // Contact Us Page Sections
  contact_intro: ContactIntroSection,
  contact_information: ContactInformationSection,
};

// Fallback registry mapped by generic section type
const SECTION_TYPE_REGISTRY: Record<
  string,
  React.ComponentType<{ section: PageSection; locale: SupportedLocale }>
> = {
  hero: HeroSection,
  stats: StatsSection,
  'focus-area': FocusAreaSection,
  benefits: BenefitsSection,
  subsidiaries: SubsidiariesSection,
  'blog-list': BlogListSection,
  cta: CtaSection,
  'about-us': AboutIntroSection,
  'contact-information': ContactInformationSection,
};

// Section keys that do not correspond to page body sections in already-ui/index.html.
// Specifically: 'footer_introduction' is metadata for the Footer component itself,
// and 'contact_cta' is not part of the already-ui homepage layout.
const IGNORED_SECTION_KEYS = new Set(['contact_cta', 'footer_introduction', 'page_banner']);

// Resolve component: Exact Key -> Content Element Heuristic -> Normalized Key -> Generic Type
function resolveSectionComponent(
  section: PageSection
): React.ComponentType<{ section: PageSection; locale: SupportedLocale }> | null {
  const sectionKey = getTextValue(section, 'section_key', '').trim();
  const normalizedKey = sectionKey.toLowerCase().replace(/[^a-z0-9_]/g, '_');

  // 1. Exact match in SECTION_KEY_REGISTRY
  if (sectionKey && SECTION_KEY_REGISTRY[sectionKey]) {
    return SECTION_KEY_REGISTRY[sectionKey];
  }

  // 2. Element-level heuristic detection (highest reliability regardless of key suffix or custom type)
  const elementNames = new Set(section.content_elements?.map((el) => el.name) || []);

  if (elementNames.has('leaders')) {
    return LeadershipSection;
  }
  if (elementNames.has('mission') || elementNames.has('vision')) {
    return MissionVisionSection;
  }
  if (elementNames.has('countries')) {
    return GlobalPresenceSection;
  }
  if (elementNames.has('hero_banner_bg_video')) {
    return HeroSection;
  }
  if (elementNames.has('supporting_description')) {
    return AboutIntroSection;
  }

  // 3. Normalized / Substring Key Matching (handles dynamic keys like "leadership TVM", "about_intro_v2", etc.)
  if (normalizedKey.includes('leadership') || normalizedKey.includes('leader')) {
    return LeadershipSection;
  }
  if (normalizedKey.includes('mission') || normalizedKey.includes('vision')) {
    return MissionVisionSection;
  }
  if (normalizedKey.includes('value')) {
    return CompanyValuesSection;
  }
  if (normalizedKey.includes('about_intro') || normalizedKey.includes('who_we_are')) {
    return AboutIntroSection;
  }
  if (normalizedKey.includes('statistic') || normalizedKey.includes('number')) {
    return StatsSection;
  }
  if (normalizedKey.includes('focus_area') || normalizedKey.includes('capabilit')) {
    return FocusAreaSection;
  }
  if (normalizedKey.includes('why_infikor') || normalizedKey.includes('benefit')) {
    return BenefitsSection;
  }
  if (normalizedKey.includes('subsidiary_directory')) {
    return SubsidiaryDirectorySection;
  }
  if (normalizedKey.includes('subsidiaries_intro')) {
    return SubsidiaryIntroSection;
  }
  if (normalizedKey.includes('subsidiaries')) {
    return SubsidiariesSection;
  }
  if (normalizedKey.includes('presence') || normalizedKey.includes('global') || normalizedKey.includes('footprint')) {
    return GlobalPresenceSection;
  }
  if (normalizedKey.includes('latest_update') || normalizedKey.includes('news') || normalizedKey.includes('blog')) {
    return BlogListSection;
  }
  if (normalizedKey.includes('contact_info') || normalizedKey.includes('contact_details')) {
    return ContactInformationSection;
  }
  if (normalizedKey.includes('contact_intro')) {
    return ContactIntroSection;
  }

  // 4. Fallback by generic section type
  if (SECTION_TYPE_REGISTRY[section.type]) {
    return SECTION_TYPE_REGISTRY[section.type];
  }

  return null;
}

export function SectionRenderer({ sections, locale }: SectionRendererProps) {
  // Sort sections strictly by order property
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col w-full">
      {sortedSections.map((section) => {
        const sectionKey = getTextValue(section, 'section_key', '');

        // Skip ignored sections to match already-ui structure exactly
        if (IGNORED_SECTION_KEYS.has(sectionKey)) {
          return null;
        }

        // Home about section (Section 18) is already integrated into HeroSection beneath the banner
        const isHomeAboutSection = section.content_elements?.some(
          (el) => el.name === 'home_about_us_heading' || el.name === 'home_about_us_feature_image'
        );
        if (isHomeAboutSection) {
          return null;
        }

        // Section 19 (home_subsediary_slider) is legacy/duplicate metadata for subsidiaries slider already rendered by section 5
        const isHomeSubsidiariesDuplicate = section.content_elements?.some(
          (el) => el.name === 'home_subsediary_slider' || el.name === 'home_Subsidiaries'
        );
        if (isHomeSubsidiariesDuplicate) {
          return null;
        }

        // Resolve component with fuzzy and element heuristics
        const Component = resolveSectionComponent(section);

        if (!Component) {
          if (process.env.NODE_ENV === 'development') {
            console.warn(
              `[SectionRenderer] Unmapped section type: "${section.type}" (key: "${sectionKey}")`
            );
          }
          return null;
        }

        return (
          <Component
            key={section.id ?? `${section.type}-${section.order}`}
            section={section}
            locale={locale}
            {...({ allSections: sortedSections } as Record<string, unknown>)}
          />
        );
      })}
    </div>
  );
}
