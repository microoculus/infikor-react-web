import React from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export default function LocaleNotFound() {
  return (
    <SectionWrapper variant="surface" spacing="lg" className="min-h-[70vh] flex items-center">
      <Container size="narrow" className="text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#3F4083] mb-3 block">
          Error 404
        </span>
        <h1 className="display-title font-medium primary-text-color mb-4">
          Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-[#64748B] max-w-md mx-auto mb-8 leading-relaxed">
          The requested page could not be located. It may have been relocated, updated, or temporarily archived.
        </p>
        <Button href="/" size="md" variant="primary">
          Return to Homepage
        </Button>
      </Container>
    </SectionWrapper>
  );
}
