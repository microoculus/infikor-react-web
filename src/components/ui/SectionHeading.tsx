import React from 'react';
import { Eyebrow, type EyebrowProps } from './Eyebrow';
import { cn } from '@/lib/utils/cn';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  eyebrowVariant?: EyebrowProps['variant'];
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  variant?: 'default' | 'white';
}

export function SectionHeading({
  className,
  eyebrow,
  eyebrowVariant,
  title,
  description,
  align = 'left',
  variant = 'default',
  ...props
}: SectionHeadingProps) {
  const isWhite = variant === 'white';

  return (
    <div
      className={cn(
        'max-w-3xl space-y-3.5',
        {
          'text-left': align === 'left',
          'text-center mx-auto': align === 'center',
          'text-right ml-auto': align === 'right',
        },
        className
      )}
      {...props}
    >
      {eyebrow && (
        <div>
          <Eyebrow variant={eyebrowVariant || (isWhite ? 'white' : 'brand')}>
            {eyebrow}
          </Eyebrow>
        </div>
      )}
      <h2
        className={cn(
          'section-title font-medium leading-[1.2]',
          isWhite ? 'text-white' : 'primary-text-color'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-base sm:text-lg font-light leading-relaxed',
            isWhite ? 'text-white/80' : 'text-[#475569]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
