import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'white';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  href?: string;
  target?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      href,
      target,
      iconLeft,
      iconRight,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center font-medium transition-all duration-200 select-none rounded-lg focus-visible:outline-2 focus-visible:outline-[#3F4083] focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer active:scale-[0.98] whitespace-nowrap',
      {
        // Variants
        'primary-bg-color text-white hover:bg-[#313272] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 shadow-xs': variant === 'primary',
        'bg-[#141724] text-white hover:bg-[#1E2337] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 shadow-xs': variant === 'secondary',
        'border border-[#CBD5E1] bg-white text-[#141724] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 shadow-xs': variant === 'outline',
        'bg-transparent text-[#141724] hover:bg-[#F1F5F9] active:bg-[#E2E8F0]': variant === 'ghost',
        'bg-transparent text-[#3F4083] hover:underline p-0 h-auto font-medium': variant === 'link',
        'bg-white text-[#3F4083] hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 shadow-sm active:bg-gray-100': variant === 'white',

        // Sizes
        'h-9 px-3.5 text-xs gap-1.5': size === 'sm',
        'h-11 px-5 text-sm gap-2': size === 'md',
        'h-13 px-7 text-base gap-2.5': size === 'lg',
      },
      className
    );

    const content = (
      <>
        {isLoading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2 shrink-0" aria-hidden="true" />
        ) : (
          iconLeft && <span className="shrink-0 inline-flex items-center">{iconLeft}</span>
        )}
        <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
        {!isLoading && iconRight && <span className="shrink-0 inline-flex items-center">{iconRight}</span>}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          target={target}
          className={baseStyles}
          ref={ref as React.Ref<HTMLAnchorElement>}
          aria-disabled={disabled || isLoading}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={baseStyles}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
