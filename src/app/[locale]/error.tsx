'use client';

import React, { useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ErrorState } from '@/components/ui/ErrorState';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LocaleError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('[Application Error Caught]:', error.message);
  }, [error]);

  return (
    <SectionWrapper variant="default" spacing="lg" className="min-h-[60vh] flex items-center">
      <Container size="narrow">
        <ErrorState
          title="Content Temporarily Unavailable"
          message="We encountered an issue rendering this section. Our systems are stable, please retry or return home."
          onRetry={reset}
          homeHref="/"
        />
      </Container>
    </SectionWrapper>
  );
}
