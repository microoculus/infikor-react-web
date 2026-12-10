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
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SlickSlider } from '@/components/ui/SlickSlider';
import { smoothEase } from '@/components/animations/motion-variants';

interface FocusAreaItem {
  title: string;
  image: string;
}

interface FocusAreaSectionProps {
  section: PageSection;
  locale?: SupportedLocale;
}

const DEFAULT_FOCUS_AREAS: FocusAreaItem[] = [
  {
    title: 'Pharmaceutical Sales & Marketing',
    image: '/img/home/focus-areas-1.jpg',
  },
  {
    title: 'Logistics & Distribution',
    image: '/img/home/img-8.jpg',
  },
  {
    title: 'In-licensing & Out-licensing',
    image: '/img/home/img-10.jpg',
  },
  {
    title: 'Generic Drug Development',
    image: '/img/home/focus-areas-4.jpg',
  },
  {
    title: 'Sterile Manufacturing',
    image: '/img/home/focus-areas-5.jpg',
  },
  {
    title: 'Medical Device Distribution & Marketing',
    image: '/img/home/focus-areas-6.jpg',
  },
  {
    title: 'Regulatory Affairs & GMP Consulting',
    image: '/img/home/focus-areas-7.jpg',
  },
  {
    title: 'Pharmaco Vigilance Services',
    image: '/img/home/img-9.jpg',
  },
];

export function FocusAreaSection({ section, locale = 'en' }: FocusAreaSectionProps) {
  const t = getTranslations(locale);
  const shouldReduceMotion = useReducedMotion();

  const eyebrow = getTextValue(section, 'section_label', t.home.ourFocusAreas);
  const heading = getHeadingValue(section, 'heading', 'Focused Investments. Global Impact.');
  const description = getTextValue(
    section,
    'description',
    'By consolidating leadership, resources, and strategic vision, INFIKOR empowers its subsidiaries to achieve greater impact across global markets. Our collective strength lies in expertise across multiple domains:'
  );

  const rawItems = getRepeaterValue<{ name?: string; title?: string; image?: string }>(section, 'items', []);
  const items: FocusAreaItem[] = rawItems.length > 0
    ? rawItems.map((item, idx) => ({
        title: item.title || item.name || DEFAULT_FOCUS_AREAS[idx % DEFAULT_FOCUS_AREAS.length].title,
        image: item.image || DEFAULT_FOCUS_AREAS[idx % DEFAULT_FOCUS_AREAS.length].image,
      }))
    : DEFAULT_FOCUS_AREAS;

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (5 cols): Eyebrow, Heading, Description */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: smoothEase }}
            className="lg:col-span-5 space-y-4"
          >
            <h5 className="text-sm sm:text-base font-medium text-[#475569] uppercase tracking-wider">
              {eyebrow || t.home.ourFocusAreas}
            </h5>
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.5rem] font-medium primary-text-color leading-[1.2]">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-[#334155] font-light leading-relaxed">
              {description}
            </p>
          </motion.div>

          {/* Right Column (7 cols): Slider-2 with exact arrow placing & zero scrollbar */}
          <div className="lg:col-span-7 relative">
            <SlickSlider
              slidesToShow={{ desktop: 2, tablet: 2, mobile: 1 }}
              arrowTop="50%"
              slidePaddingPx={12}
              autoplay
              autoplaySpeed={5000}
            >
              {items.map((item, idx) => {
                const isRemote =
                  item.image.startsWith('http://') || item.image.startsWith('https://');
                return (
                  <div
                    key={idx}
                    className="relative w-full aspect-3/4 rounded-lg overflow-hidden group select-none"
                  >
                    {/* Card Image */}
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      unoptimized={isRemote}
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-400"
                    />

                    {/* Bottom Gradient Overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/85 via-black/45 to-transparent z-1 pointer-events-none" />

                    {/* Centered White Title at bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center z-10">
                      <h5 className="text-base sm:text-lg font-medium text-white leading-snug drop-shadow-sm">
                        {item.title}
                      </h5>
                    </div>
                  </div>
                );
              })}
            </SlickSlider>
          </div>
        </div>
      </Container>
    </section>
  );
}
