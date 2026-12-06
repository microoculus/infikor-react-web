'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import { getTextValue, getHeadingValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { ContactForm } from '@/components/contact/ContactForm';
import { SlickSlider } from '@/components/ui/SlickSlider';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';

interface ContactInformationSectionProps {
  section: PageSection;
  locale: SupportedLocale;
  allSections?: PageSection[];
}

interface RegionalOffice {
  name: string;
  image: string;
  phone?: string;
  phone2?: string;
  email?: string;
  website?: string;
}

const REGIONAL_OFFICES: RegionalOffice[] = [
  {
    name: 'Sky Pharma',
    image: '/img/sky.jpg',
    phone: '+971 48760540',
    email: 'info@skypharma.com',
    website: 'skypharma.com',
  },
  {
    name: 'AICE Healthcare',
    image: '/img/aice.jpg',
    phone: '919554977344',
    phone2: '916364222629',
    email: 'connect@aicehealthcare.com',
    website: 'aicehealthcare.com',
  },
  {
    name: 'Skymed Pharma',
    image: '/img/sky-med.jpg',
    phone: '+971 48760540',
    email: 'info@skymedpharma.com',
    website: 'skymedpharma.com',
  },
  {
    name: 'LLC Solutions',
    image: '/img/solutions.jpg',
    phone: '+380 97 151 80 73',
    website: 'www.solutionsukraine.com',
  },
  {
    name: 'Gydan Lifescience Pvt. Ltd.',
    image: '/img/gydan.jpg',
    phone: '+91 0474-2767673',
    email: 'info@gayden.com',
  },
  {
    name: 'Blooming',
    image: '/img/blooming.jpg',
    phone: '+380 97 151 80 73',
  },
  {
    name: 'Sance Steriles Pvt. Ltd.',
    image: '/img/sance.jpg',
  },
  {
    name: 'Skynity Pharma Sdn. Bhd.',
    image: '/img/skynity.jpg',
    email: 'info@skynitipharma.com',
  },
];

export function ContactInformationSection({
  section,
  locale,
  allSections,
}: ContactInformationSectionProps) {
  const t = getTranslations(locale);
  const isNonEnglishFixture =
    locale !== 'en' &&
    getTextValue(section, 'office_label', '') === 'Head Office';

  // Extract narrative content from contact_intro section (Section 16 in API) if present in allSections,
  // falling back to section itself or verified defaults.
  const introSection =
    allSections?.find((s) => {
      const key = getTextValue(s, 'section_key', '').toLowerCase();
      return (
        key.includes('contact_intro') ||
        s.content_elements?.some((el) => el.name === 'eyebrow' || el.value === 'contact_intro')
      );
    }) || section;

  const eyebrow = isNonEnglishFixture
    ? t.contact.introEyebrow
    : getTextValue(
        introSection,
        'eyebrow',
        getTextValue(section, 'eyebrow', t.contact.introEyebrow)
      );
  const heading = isNonEnglishFixture
    ? t.contact.introHeading
    : getHeadingValue(
        introSection,
        'heading',
        getHeadingValue(section, 'heading', t.contact.introHeading)
      );
  const description = isNonEnglishFixture
    ? t.contact.introDescription
    : getTextValue(
        introSection,
        'description',
        getTextValue(section, 'description', t.contact.introDescription)
      );

  // Extract contact details directly from contact_information (Section 17 in API)
  const officeLabel = isNonEnglishFixture
    ? t.contact.headOffice
    : getTextValue(section, 'office_label', t.contact.headOffice);
  const address = getTextValue(
    section,
    'address',
    'Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, UAE'
  );

  const phoneLabel = isNonEnglishFixture
    ? t.contact.phone
    : getTextValue(section, 'phone_label', t.contact.phone);
  const phone = getTextValue(section, 'phone', '+971 48760540');
  const phoneLink = getTextValue(section, 'phone_link', '');
  const phoneHref = phoneLink || `tel:${phone.replace(/\s+/g, '')}`;

  const emailLabel = isNonEnglishFixture
    ? t.contact.email
    : getTextValue(section, 'email_label', t.contact.email);
  const email = getTextValue(section, 'email', 'info@infikor.com');
  const emailLink = getTextValue(section, 'email_link', '');
  const emailHref = emailLink || `mailto:${email.trim()}`;

  return (
    <div className="w-full bg-white">
      {/* ======================================================== */}
      {/* 1. Main Contact Information & Message Form Block         */}
      {/* ======================================================== */}
      <section className="w-full py-16 sm:py-20 lg:py-24 border-b border-[#E2E8F0]">
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column matching col-md-6 */}
            <div className="md:col-span-6 space-y-6 text-start">
              {eyebrow && (
                <h5 className="font-1 text-sm sm:text-base font-medium text-[#575757] uppercase tracking-wider mb-2">
                  {eyebrow}
                </h5>
              )}

              <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal primary-text-color leading-[1.2] mb-4">
                {heading}
              </h2>

              <p className="text-base sm:text-lg lg:text-[1.25rem] text-[#212529] font-normal leading-relaxed mb-8">
                {description}
              </p>

              {/* Head Office */}
              <div className="flex items-start text-start mb-6">
                <div className="relative w-11 h-11 shrink-0 me-4 mt-0.5">
                  <Image
                    src="/img/address-icon.svg"
                    alt={officeLabel}
                    width={42}
                    height={42}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div>
                  <h6 className="font-1 text-base font-semibold text-[#06060B] mb-1">
                    {officeLabel}
                  </h6>
                  <p className="text-sm text-[#575757] font-normal mb-0 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start text-start mb-6">
                <div className="relative w-11 h-11 shrink-0 me-4 mt-0.5">
                  <Image
                    src="/img/phone-icon.svg"
                    alt={phoneLabel}
                    width={42}
                    height={42}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div>
                  <h6 className="font-1 text-base font-semibold text-[#06060B] mb-1">
                    {phoneLabel}
                  </h6>
                  <p className="text-sm font-normal mb-0">
                    <a
                      href={phoneHref}
                      className="text-[#575757] hover:text-[#3F4083] transition-colors"
                    >
                      {phone}
                    </a>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start text-start">
                <div className="relative w-11 h-11 shrink-0 me-4 mt-0.5">
                  <Image
                    src="/img/mail-icon.svg"
                    alt={emailLabel}
                    width={42}
                    height={42}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div>
                  <h6 className="font-1 text-base font-semibold text-[#06060B] mb-1">
                    {emailLabel}
                  </h6>
                  <p className="text-sm font-normal mb-0">
                    <a
                      href={emailHref}
                      className="text-[#3F4083] hover:underline transition-colors"
                    >
                      {email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column matching col-md-4 offset-md-2 */}
            <div className="md:col-span-5 md:col-start-8">
              <ContactForm locale={locale} />
            </div>
          </div>
        </Container>
      </section>

      {/* ======================================================== */}
      {/* 2. Regional Office Contact Slider Block                   */}
      {/* ======================================================== */}
      <section className="w-full py-16 sm:py-20 lg:py-24 border-b border-[#E2E8F0]">
        <Container size="default">
          <div className="mb-8 sm:mb-10 text-start">
            <h5 className="font-1 text-sm sm:text-base font-medium text-[#575757] uppercase tracking-wider mb-2">
              {t.contact.regionalEyebrow}
            </h5>
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-normal primary-text-color leading-[1.2]">
              {t.contact.regionalHeading}
            </h2>
          </div>

          <div className="relative">
            <SlickSlider
              slidesToShow={{ desktop: 4, tablet: 3, mobile: 2 }}
              arrowTop="26%"
              slidePaddingPx={15}
              autoplay
              autoplaySpeed={2800}
            >
              {REGIONAL_OFFICES.map((office, idx) => (
                <div key={idx} className="w-full bg-transparent border-0 select-none flex flex-col">
                  {/* Card Image */}
                  <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100">
                    <Image
                      src={office.image}
                      alt={office.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="pt-4 pb-2 flex flex-col space-y-1 text-start">
                    <h5 className="secondary-font text-base sm:text-lg font-medium text-[#06060B] mb-1">
                      {office.name}
                    </h5>
                    <div className="text-xs text-[#575757] space-y-0.5 leading-snug">
                      {office.phone && (
                        <div>
                          <a href={`tel:${office.phone.replace(/\s+/g, '')}`} className="hover:underline">
                            {office.phone}
                          </a>
                        </div>
                      )}
                      {office.phone2 && (
                        <div>
                          <a href={`tel:${office.phone2.replace(/\s+/g, '')}`} className="hover:underline">
                            {office.phone2}
                          </a>
                        </div>
                      )}
                      {office.email && (
                        <div>
                          <a href={`mailto:${office.email}`} className="text-[#3F4083] hover:underline">
                            {office.email}
                          </a>
                        </div>
                      )}
                      {office.website && (
                        <div>
                          <a
                            href={office.website.startsWith('http') ? office.website : `https://${office.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {office.website}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </SlickSlider>
          </div>
        </Container>
      </section>

      {/* ======================================================== */}
      {/* 3. Full-width Google Maps Embed matching already-ui       */}
      {/* ======================================================== */}
      <section className="w-full p-0 leading-none">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.8064689061066!2d55.23955900000001!3d25.074547799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6e8c137f15e9%3A0x8fe80dce6bb99a4f!2sDubai%20Science%20Park%20by%20TECOM%20Group!5e0!3m2!1sen!2sin!4v1755607275494!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="INFIKOR Location Map"
        />
      </section>
    </div>
  );
}
