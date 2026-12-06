'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import type { PageSection } from '@/types/cms';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import {
  getHeadingValue,
  getTextValue,
  getRepeaterValue,
  getImageValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { smoothEase } from '@/components/animations/motion-variants';

interface BenefitItem {
  heading: string;
  description: string;
}

interface BenefitsSectionProps {
  section: PageSection;
  locale?: SupportedLocale;
}

const DEFAULT_BENEFITS: BenefitItem[] = [
  {
    heading: 'Healthcare-Exclusive Focus',
    description: 'Deep domain expertise across pharma, medtech, and biotech.',
  },
  {
    heading: 'Collaborative Partnerships',
    description: 'We co-create value with founders, not just fund them.',
  },
  {
    heading: 'Global Connections',
    description: 'Access to world-class networks, advisors, and markets.',
  },
  {
    heading: 'Growth-Driven Capital',
    description: 'Smart money for scaling life-changing innovations.',
  },
];

export function BenefitsSection({ section, locale = 'en' }: BenefitsSectionProps) {
  const t = getTranslations(locale);
  const shouldReduceMotion = useReducedMotion();
  const eyebrow = getTextValue(section, 'section_label', t.home.whyInfikor);
  const heading = getHeadingValue(section, 'heading', 'What Sets INFIKOR Apart');
  const description = getTextValue(
    section,
    'description',
    'We co-create value with founders, not just fund them.'
  );
  const bgImage = getImageValue(section, 'image') || '/img/home/img-4.jpg';
  const isRemoteImage = bgImage.startsWith('http://') || bgImage.startsWith('https://');

  const rawItems = getRepeaterValue<BenefitItem>(section, 'items', []);
  const items = rawItems.length > 0 ? rawItems : DEFAULT_BENEFITS;

  return (
    <section className="relative w-full primary-bg-color text-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[640px]">
        {/* Left Half: Background Image */}
        <div className="relative hidden lg:block lg:col-span-6 w-full h-full min-h-[500px]">
          <Image
            src={bgImage}
            alt={heading || 'What Sets INFIKOR Apart'}
            fill
            sizes="50vw"
            unoptimized={isRemoteImage}
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#3F4083]/30" />
        </div>

        {/* Right Half: Content Column */}
        <div className="lg:col-span-6 flex items-center py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 xl:px-20">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: smoothEase }}
            className="max-w-xl space-y-6"
          >
            <div className="space-y-2">
              <h5 className="text-sm sm:text-base font-medium text-white/80 uppercase tracking-wider">
                {eyebrow || t.home.whyInfikor}
              </h5>
              <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-medium text-white leading-[1.2]">
                {heading}
              </h2>
              <p className="text-lg sm:text-xl font-light text-white/90 leading-relaxed pt-1">
                {description}
              </p>
            </div>

            {/* 4 Feature Items */}
            <div className="space-y-5 pt-3">
              {items.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <h5 className="text-base sm:text-lg font-medium text-white">
                    {item.heading}
                  </h5>
                  <p className="text-sm sm:text-base font-light text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
