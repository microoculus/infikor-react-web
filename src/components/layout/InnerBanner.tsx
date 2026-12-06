'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';

interface InnerBannerProps {
  title: string;
  bgImage: string; // e.g. '/img/banner01.jpg'
  breadcrumbLabel?: string;
}

export function InnerBanner({ title, bgImage }: InnerBannerProps) {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative min-h-[180px] sm:min-h-[220px] md:min-h-[260px] flex items-center">
        {/* Background Image with Dark Tint Overlay matching #inner-slider */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          {/* Exact overlay matching style.css: #231F20 with 0.6 opacity */}
          <div className="absolute inset-0 bg-[#231F20]/60 pointer-events-none" />
        </div>

        {/* Caption with RTL alignment support */}
        <Container size="default" className="relative z-10 py-12 sm:py-16 md:py-20">
          <div className="max-w-3xl text-start">
            <h1 className="secondary-font text-2xl sm:text-3xl md:text-4xl lg:text-[2.375rem] font-medium text-white tracking-tight leading-tight m-0">
              {title}
            </h1>
          </div>
        </Container>
      </div>
    </div>
  );
}
