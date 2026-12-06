'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import type { PageSection } from '@/types/cms';
import {
  getTextValue,
  getHeadingValue,
  getUrlValue,
  getImageValue,
  getVideoValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import { smoothEase } from '@/components/animations/motion-variants';

interface HeroSectionProps {
  section: PageSection;
  locale: SupportedLocale;
  allSections?: PageSection[];
}

export function HeroSection({ section, locale, allSections }: HeroSectionProps) {
  const t = getTranslations(locale);
  const shouldReduceMotion = useReducedMotion();

  // 1. VIDEO BANNER: Taken directly from API response (hero_banner_bg_video)
  const cmsVideo =
    getVideoValue(section, 'hero_banner_bg_video') ||
    getVideoValue(section, 'video') ||
    '/videos/banner-videos.mp4';

  // 2. ABOUT INFIKOR: Taken from Section 18 (home_about_us) or Section 1 fallback
  const aboutSection = allSections?.find((s) =>
    s.content_elements?.some(
      (el) =>
        el.name === 'home_about_us_heading' ||
        el.name === 'home_about_us_feature_image' ||
        el.name === 'home_about_us_deatils'
    )
  );

  const cmsEyebrow =
    (aboutSection ? getTextValue(aboutSection, 'home_about_us_heading') : null) ||
    'About INFIKOR';

  const cmsHeading =
    (aboutSection ? getHeadingValue(aboutSection, 'home_about_us_sub_heading') : null) ||
    getHeadingValue(section, 'heading', 'Your Strategic Partner in Health & Pharma Investments');

  const cmsDescription =
    (aboutSection ? getTextValue(aboutSection, 'home_about_us_deatils') : null) ||
    getTextValue(
      section,
      'description',
      'INFIKOR Holdings, headquartered in Dubai and established in 2022, is a visionary investment and strategic management group focused on advancing global healthcare. Founded after the successful establishment of several high-performing pharmaceutical companies, INFIKOR was envisioned as a unified platform to bring these companies together under a cohesive strategic structure—promoting collaboration, operational excellence, and sustainable long-term growth.'
    );

  const bannerHeading =
    getHeadingValue(section, 'banner_heading') ||
    'Empowering Healthcare. Uniting Excellence. Globally.';
  const bannerSubtitle =
    getTextValue(section, 'banner_subtitle') ||
    'At INFIKOR, we invest in visionary healthcare ventures transforming how the world heals, treats, and thrives.';

  const buttonLabel =
    (aboutSection ? getTextValue(aboutSection, 'button_label') : null) ||
    getTextValue(section, 'button_label', t.home.readMore);
  const buttonUrlRaw =
    (aboutSection ? getUrlValue(aboutSection, 'home_about_us_sub_read_more_button') : null) ||
    getUrlValue(section, 'button_url', `/${locale}/about-us`);

  // 3. IMAGE: Taken directly from API response (home_about_us_feature_image or image)
  const cmsImage =
    (aboutSection ? getImageValue(aboutSection, 'home_about_us_feature_image') : null) ||
    getImageValue(section, 'image') ||
    '/img/img-1.jpg';
  const displayImage = cmsImage || '/img/img-1.jpg';
  const isRemoteImage = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  // Convert external/legacy URL to localized route if needed
  const targetUrl = buttonUrlRaw.includes('about-us')
    ? `/${locale}/about-us`
    : buttonUrlRaw;

  return (
    <div className="w-full flex flex-col">
      {/* ======================================================== */}
      {/* 1. TOP BANNER BLOCK: Full-width Background Video & Hero   */}
      {/* ======================================================== */}
      <section className="relative w-full h-[85vh] min-h-[580px] max-h-[820px] flex items-center justify-center overflow-hidden bg-black text-white">
        {/* Background Video directly from CMS API */}
        <video
          key={cmsVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        >
          {cmsVideo && cmsVideo !== '/videos/banner-videos.mp4' && (
            <source src={cmsVideo} type="video/mp4" />
          )}
          <source src="/videos/banner-videos.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Subtle Video Overlay (matches already-ui rgba(2, 2, 2, 0.35)) */}
        <div className="absolute inset-0 bg-black/30 z-[1] pointer-events-none" />

        {/* Centered Caption */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="space-y-4 sm:space-y-6"
          >
            <h1 className="secondary-font text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] font-medium text-white tracking-tight leading-[1.15] text-balance drop-shadow-md">
              {bannerHeading}
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-light text-white/95 max-w-2xl mx-auto leading-relaxed text-balance drop-shadow-sm">
              {bannerSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. ABOUT INFIKOR CONTENT BLOCK (2-Column Original Layout) */}
      {/* ======================================================== */}
      <section className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="lg:col-span-6 space-y-5"
            >
              <h5 className="text-sm sm:text-base font-medium text-[#475569] uppercase tracking-wider">
                {cmsEyebrow}
              </h5>
              <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-medium primary-text-color leading-[1.2]">
                {cmsHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#334155] font-light leading-relaxed">
                {cmsDescription}
              </p>
              <div className="pt-2">
                <Button
                  href={targetUrl}
                  size="lg"
                  variant="primary"
                  className="bg-[#3F4083] hover:bg-[#313272] text-white px-8 py-3 rounded-md font-medium text-base shadow-sm hover:shadow-md transition-all inline-flex items-center gap-2 whitespace-nowrap group"
                  iconRight={<ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />}
                >
                  <span className="whitespace-nowrap">{buttonLabel}</span>
                </Button>
              </div>
            </motion.div>

            {/* Right Image Column (Taken directly from CMS API) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.1, ease: smoothEase }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-xl aspect-4/3 rounded-xl overflow-hidden shadow-lg border border-[#E2E8F0]">
                <Image
                  src={displayImage}
                  alt={cmsHeading || 'About INFIKOR'}
                  fill
                  priority
                  unoptimized={isRemoteImage}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}
