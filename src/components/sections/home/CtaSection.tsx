'use client';

import React from 'react';
import type { PageSection } from '@/types/cms';
import {
  getHeadingValue,
  getTextValue,
  getUrlValue,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import type { SupportedLocale } from '@/config/constants';
import { MotionSection } from '@/components/animations/MotionSection';

interface CtaSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export function CtaSection({ section, locale }: CtaSectionProps) {
  const heading = getHeadingValue(section, 'heading', 'Connect with INFIKOR');
  const email = getTextValue(section, 'email', 'info@infikor.com');
  const phone = getTextValue(section, 'phone', '+971 48760540');
  const buttonLabel = getTextValue(section, 'button_label', 'Contact Us');
  const buttonUrlRaw = getUrlValue(section, 'button_url', `/${locale}/contact-us`);

  const targetUrl = buttonUrlRaw.includes('contact-us')
    ? `/${locale}/contact-us`
    : buttonUrlRaw;

  return (
    <SectionWrapper variant="brand" spacing="lg">
      <Container size="default">
        <MotionSection variant="fadeUp" className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-semibold tracking-widest uppercase text-white/80">
              Institutional Partnership
            </span>
            <h2 className="display-title font-medium text-white">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed">
              We welcome strategic dialogue with healthcare innovators, clinical founders, and distribution partners across our global footprint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-5 shrink-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-sm text-white/90">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                <Mail className="w-4 h-4 text-white/80" />
                <span>{email}</span>
              </a>
              <span className="hidden sm:inline text-white/40">&bull;</span>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors underline-offset-4 hover:underline"
              >
                <Phone className="w-4 h-4 text-white/80" />
                <span>{phone}</span>
              </a>
            </div>

            <Button
              href={targetUrl}
              variant="white"
              size="lg"
              iconRight={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto"
            >
              {buttonLabel}
            </Button>
          </div>
        </MotionSection>
      </Container>
    </SectionWrapper>
  );
}
