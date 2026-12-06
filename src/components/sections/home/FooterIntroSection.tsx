import React from 'react';
import type { PageSection } from '@/types/cms';
import { getHeadingValue, getTextValue } from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ShieldCheck } from 'lucide-react';
import type { SupportedLocale } from '@/config/constants';

interface FooterIntroSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export function FooterIntroSection({ section, locale }: FooterIntroSectionProps) {
  const heading = getHeadingValue(section, 'heading', 'INFIKOR Holdings');
  const description = getTextValue(
    section,
    'description',
    'Based in Dubai since 2022, INFIKOR Holdings invests in healthcare and provides strategic direction to its group companies.'
  );

  return (
    <SectionWrapper variant="surface" spacing="sm" className="border-t border-[#E2E8F0]">
      <Container size="default">
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#3F4083]" />
            <span className="font-semibold text-[#141724]">{heading}</span>
            <span>&mdash;</span>
            <span>{description}</span>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-[#94A3B8]">
            Headquartered in Dubai Science Park, UAE
          </span>
        </div>
      </Container>
    </SectionWrapper>
  );
}
