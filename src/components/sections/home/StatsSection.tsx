'use client';

import React from 'react';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import { getHeadingValue, getRepeaterValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { Counter } from '@/components/animations/Counter';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerGroup';

interface StatItem {
  label: string;
  value: number | string;
  suffix?: string;
  icon?: string;
}

interface StatsSectionProps {
  section: PageSection;
}

const STAT_ICONS: Record<string, string> = {
  Products: '/img/home/product-icon.svg',
  Countries: '/img/home/county-icon.svg',
  Companies: '/img/home/company-icon.svg',
  'Marketing Authorizations': '/img/home/authorizations-icon.svg',
};

const DEFAULT_STATS: StatItem[] = [
  { label: 'Products', value: 125, suffix: '+', icon: '/img/home/product-icon.svg' },
  { label: 'Countries', value: 20, suffix: '', icon: '/img/home/county-icon.svg' },
  { label: 'Companies', value: 8, suffix: '', icon: '/img/home/company-icon.svg' },
  { label: 'Marketing Authorizations', value: 50, suffix: '', icon: '/img/home/authorizations-icon.svg' },
];

interface FormattedStatItem {
  label: string;
  targetValue: number;
  suffix: string;
  icon: string;
}

export function StatsSection({ section }: StatsSectionProps) {
  const rawItems = getRepeaterValue<StatItem>(section, 'items', []);

  // Format items from CMS or fallback to confirmed original stats
  const items: FormattedStatItem[] = rawItems.length > 0
    ? rawItems.map((item) => {
        const label = item.label || '';
        const targetValue = typeof item.value === 'number'
          ? item.value
          : parseInt(String(item.value), 10) || 0;
        const icon = STAT_ICONS[label] || '/img/home/product-icon.svg';
        const suffix = item.suffix || (label === 'Products' ? '+' : '');
        return { label, targetValue, suffix, icon };
      })
    : DEFAULT_STATS.map((d) => ({
        label: d.label,
        targetValue: typeof d.value === 'number' ? d.value : parseInt(String(d.value), 10),
        suffix: d.suffix || '',
        icon: d.icon || '/img/home/product-icon.svg',
      }));

  return (
    <section className="w-full primary-bg-color py-10 sm:py-12 text-white">
      <Container size="default">
        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center"
        >
          {items.map((item, idx) => (
            <StaggerItem key={idx}>
              <div className="flex items-center justify-start lg:justify-center gap-4">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0">
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={44}
                    height={44}
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>
                <div className="flex flex-col">
                  <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.25rem] font-medium leading-none text-white tracking-tight">
                    <Counter value={item.targetValue} suffix={item.suffix} />
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 font-normal mt-1 leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
