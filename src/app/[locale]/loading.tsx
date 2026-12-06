import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

export default function LocaleLoading() {
  return (
    <SectionWrapper variant="default" spacing="lg">
      <Container size="default" className="space-y-6">
        <LoadingSkeleton variant="title" />
        <LoadingSkeleton variant="text" count={2} className="max-w-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <LoadingSkeleton variant="card" />
          <LoadingSkeleton variant="card" />
          <LoadingSkeleton variant="card" />
        </div>
      </Container>
    </SectionWrapper>
  );
}
