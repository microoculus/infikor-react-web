import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface LoadingSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'title' | 'card' | 'avatar' | 'block' | 'button';
  count?: number;
}

export function LoadingSkeleton({
  className,
  variant = 'block',
  count = 1,
  ...props
}: LoadingSkeletonProps) {
  const items = Array.from({ length: count });

  const getVariantStyles = () => {
    switch (variant) {
      case 'text':
        return 'h-4 w-full rounded-sm';
      case 'title':
        return 'h-8 w-2/3 rounded-md mb-4';
      case 'avatar':
        return 'w-12 h-12 rounded-full shrink-0';
      case 'card':
        return 'h-64 w-full rounded-lg border border-[#E2E8F0]';
      case 'button':
        return 'h-11 w-32 rounded-md';
      case 'block':
      default:
        return 'h-32 w-full rounded-md';
    }
  };

  return (
    <>
      {items.map((_, i) => (
        <div
          key={i}
          className={cn(
            'bg-[#E2E8F0] animate-pulse',
            getVariantStyles(),
            className
          )}
          aria-hidden="true"
          {...props}
        />
      ))}
    </>
  );
}
