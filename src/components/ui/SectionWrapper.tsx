import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'surface' | 'dark' | 'brand';
  spacing?: 'sm' | 'md' | 'lg' | 'none';
  as?: React.ElementType;
}

export function SectionWrapper({
  className,
  variant = 'default',
  spacing = 'lg',
  as: Component = 'section',
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <Component
      className={cn(
        'w-full relative overflow-hidden',
        {
          // Background variants
          'bg-white text-[#141724]': variant === 'default',
          'bg-[#F8FAFC] text-[#141724]': variant === 'surface',
          'bg-[#141724] text-white': variant === 'dark',
          'primary-bg-color text-white': variant === 'brand',

          // Vertical spacing
          'py-8 sm:py-12': spacing === 'sm',
          'py-12 sm:py-16 lg:py-20': spacing === 'md',
          'py-16 sm:py-20 lg:py-28': spacing === 'lg',
          'py-0': spacing === 'none',
        },
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
