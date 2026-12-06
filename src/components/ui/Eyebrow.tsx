import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'brand' | 'neutral' | 'white';
  hasDot?: boolean;
}

export function Eyebrow({
  className,
  variant = 'brand',
  hasDot = true,
  children,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center text-xs font-semibold tracking-widest uppercase select-none',
        {
          'text-[#3F4083]': variant === 'brand',
          'text-[#64748B]': variant === 'neutral',
          'text-white/90': variant === 'white',
        },
        className
      )}
      {...props}
    >
      {hasDot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full mr-2 shrink-0', {
            'bg-[#3F4083]': variant === 'brand',
            'bg-[#64748B]': variant === 'neutral',
            'bg-white': variant === 'white',
          })}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </div>
  );
}
