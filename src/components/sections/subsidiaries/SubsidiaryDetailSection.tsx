import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Building2, Calendar, Globe, Mail, MapPin, Phone } from 'lucide-react';
import type { PageSection } from '@/types/cms';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import { getImageValue, getTextValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

interface SubsidiaryDetailSectionProps {
  slug: string;
  pageTitle: string;
  sections: PageSection[];
  locale: SupportedLocale;
}

const SUBSIDIARY_FALLBACK_IMAGES: Record<string, string> = {
  'sance-sky-scientific': '/img/sance-sky.jpg',
  'skynity-pharma': '/img/skynity.jpg',
  'sance-steriles': '/img/sance.jpg',
  blooming: '/img/blooming.jpg',
  'gydan-lifescience': '/img/gydan.jpg',
  'llc-solutions': '/img/solutions.jpg',
  'skymed-pharma': '/img/sky-med.jpg',
  'aice-healthcare': '/img/aice.jpg',
  'sky-pharma': '/img/sky.jpg',
};

function findSection(sections: PageSection[], key: string, type: string): PageSection | undefined {
  return sections.find((s) => {
    const sk = getTextValue(s, 'section_key', '');
    return sk === key || s.type === type;
  });
}

export function SubsidiaryDetailSection({
  slug,
  pageTitle,
  sections,
  locale,
}: SubsidiaryDetailSectionProps) {
  const t = getTranslations(locale);
  const bannerSection = findSection(sections, 'company_banner', 'company-banner');
  const profileSection = findSection(sections, 'company_profile', 'company-profile');
  const contactSection = findSection(sections, 'company_contact_details', 'company-contact-details');

  const companyName =
    getTextValue(bannerSection, 'company_name', '') || pageTitle;
  const companyLogo =
    getImageValue(bannerSection, 'company_logo') ||
    SUBSIDIARY_FALLBACK_IMAGES[slug] ||
    '/img/sky.jpg';
  const isRemoteLogo = companyLogo.startsWith('http://') || companyLogo.startsWith('https://');

  const foundedYear = getTextValue(profileSection, 'founded_year', '');
  const headquarters = getTextValue(profileSection, 'headquarters', '');
  const profileHeading = getTextValue(profileSection, 'heading', '');
  const profileDescription = getTextValue(profileSection, 'description', '');

  const contactHeading = getTextValue(contactSection, 'heading', 'Contact Details');
  const address = getTextValue(contactSection, 'address', '');
  const phone = getTextValue(contactSection, 'phone', '');
  const email = getTextValue(contactSection, 'email', '');
  const website = getTextValue(contactSection, 'website', '');

  const safeWebsite =
    website && /^https?:\/\//i.test(website)
      ? website
      : website
        ? `https://${website}`
        : '';

  return (
    <SectionWrapper variant="default" spacing="lg">
      <Container size="default">
        <div className="mb-8">
          <Link
            href={`/${locale}/subsidiaries`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3F4083] hover:underline"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.subsidiaries.backToSubsidiaries}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Company Profile */}
          <div className="lg:col-span-8 space-y-6 text-start">
            <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-[#E2E8F0]">
              <div className="relative w-24 h-16 sm:w-28 sm:h-20 rounded-lg overflow-hidden border border-[#E2E8F0] bg-slate-50 shrink-0">
                <Image
                  src={companyLogo}
                  alt={companyName}
                  fill
                  sizes="112px"
                  className="object-cover object-center"
                  unoptimized={isRemoteLogo}
                />
              </div>

              <div className="space-y-1.5">
                <h2 className="secondary-font text-2xl sm:text-3xl font-medium text-[#141724]">
                  {companyName}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#475569]">
                  {headquarters && (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#3F4083]" />
                      {headquarters}
                    </span>
                  )}
                  {foundedYear && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#3F4083]" />
                      {t.subsidiaries.founded} {foundedYear}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {profileHeading && (
              <h3 className="secondary-font text-xl sm:text-2xl font-medium primary-text-color leading-snug">
                {profileHeading}
              </h3>
            )}

            {profileDescription && (
              <p className="text-base sm:text-lg text-[#334155] font-light leading-relaxed whitespace-pre-line">
                {profileDescription}
              </p>
            )}
          </div>

          {/* Right Column: Contact Details Card */}
          <aside className="lg:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 sm:p-7 space-y-5 text-start">
            <h3 className="secondary-font text-xl font-medium text-[#141724] pb-3 border-b border-[#E2E8F0]">
              {contactHeading}
            </h3>

            <div className="space-y-4 text-sm text-[#334155]">
              {address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#3F4083] shrink-0 mt-1" />
                  <span className="leading-relaxed">{address}</span>
                </div>
              )}

              {phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#3F4083] shrink-0" />
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                    className="hover:text-[#3F4083] hover:underline"
                  >
                    {phone}
                  </a>
                </div>
              )}

              {email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#3F4083] shrink-0" />
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-[#3F4083] hover:underline break-all"
                  >
                    {email}
                  </a>
                </div>
              )}

              {safeWebsite && (
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#3F4083] shrink-0" />
                  <a
                    href={safeWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3F4083] font-medium hover:underline break-all"
                  >
                    {website.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
                  </a>
                </div>
              )}
            </div>
          </aside>
        </div>
      </Container>
    </SectionWrapper>
  );
}
