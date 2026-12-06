import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'narrow' | 'default' | 'wide' | 'full';
  as?: React.ElementType;
}

export function Container({
  className,
  size = 'default',
  as: Component = 'div',
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12',
        {
          'max-w-4xl': size === 'narrow',
          'max-w-7xl': size === 'default',
          'max-w-[1440px]': size === 'wide',
          'max-w-full': size === 'full',
        },
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
