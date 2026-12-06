'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import {
  getTextValue,
  getHeadingValue,
  getRepeaterValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import type { SupportedLocale } from '@/config/constants';

interface LeadershipSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

interface LeaderItem {
  id?: number | string;
  name?: string;
  role?: string;
  designation?: string;
  image?: string | null;
  [key: string]: unknown;
}

const LOCAL_LEADER_PORTRAITS: Record<string, string> = {
  'dr. jaimon john soman': '/img/jaimon-john-soman.jpg',
  'jaimon john soman': '/img/jaimon-john-soman.jpg',
  'aji chacko abraham': '/img/aji-chacko-abraham.jpg',
};

const DEFAULT_LEADERS: LeaderItem[] = [
  {
    name: 'Dr. Jaimon John Soman',
    role: 'Founder & CEO',
    image: '/img/jaimon-john-soman.jpg',
  },
  {
    name: 'Aji Chacko Abraham',
    role: 'Chief Operating Officer',
    image: '/img/aji-chacko-abraham.jpg',
  },
];

export function LeadershipSection({ section }: LeadershipSectionProps) {
  const eyebrow = getTextValue(section, 'eyebrow', 'Leadership');
  const heading = getHeadingValue(section, 'heading', 'Meet Our Leaders');
  const description = getTextValue(
    section,
    'description',
    'Our leadership team brings together deep industry expertise and a shared commitment to advancing global healthcare through innovation and integrity.'
  );
  const rawLeaders = getRepeaterValue<LeaderItem>(section, 'leaders', DEFAULT_LEADERS);
  const leaders = rawLeaders.length > 0 ? rawLeaders : DEFAULT_LEADERS;

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <Container size="default">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column matching col-md-5 */}
          <div className="md:col-span-5 space-y-4">
            {eyebrow && (
              <h5 className="font-1 text-sm sm:text-base font-medium text-[#575757] uppercase tracking-wider mb-2">
                {eyebrow}
              </h5>
            )}

            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal primary-text-color leading-[1.2] mb-4">
              {heading}
            </h2>

            <p className="text-base sm:text-lg lg:text-[1.25rem] text-[#212529] font-normal leading-relaxed">
              {description}
            </p>
          </div>

          {/* Right Column matching col-md-6 offset-md-1 */}
          <div className="md:col-span-6 md:col-start-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {leaders.map((leader, idx) => {
                const name = leader.name || 'Executive Leader';
                const role = leader.role || leader.designation || 'Corporate Officer';
                const normalized = name.toLowerCase().trim();
                const rawImg = typeof leader.image === 'string'
                  ? leader.image
                  : (leader.image && typeof leader.image === 'object' && 'url' in leader.image)
                    ? (leader.image as { url?: string }).url
                    : null;
                const imageSrc =
                  (rawImg && rawImg.trim() !== '' ? rawImg.trim() : null) ||
                  LOCAL_LEADER_PORTRAITS[normalized] ||
                  (idx === 0 ? '/img/jaimon-john-soman.jpg' : '/img/aji-chacko-abraham.jpg');
                const isRemote = imageSrc.startsWith('http://') || imageSrc.startsWith('https://');

                return (
                  <div key={idx} className="flex flex-col text-center bg-transparent border-0">
                    {/* Card Image */}
                    <div className="relative w-full aspect-4/5 overflow-hidden bg-slate-100">
                      <Image
                        src={imageSrc}
                        alt={name}
                        fill
                        sizes="(max-width: 640px) 100vw, 300px"
                        className="object-cover object-top"
                        unoptimized={isRemote}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="pt-4 pb-2">
                      <h5 className="secondary-font text-lg font-medium text-[#06060B] mb-1">
                        {name}
                      </h5>
                      <p className="text-sm text-[#575757] mb-0 font-normal">
                        {role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
