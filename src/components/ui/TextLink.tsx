import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  withArrow?: boolean;
  variant?: 'primary' | 'muted' | 'white';
}

export function TextLink({
  className,
  href,
  external = false,
  withArrow = false,
  variant = 'primary',
  children,
  ...props
}: TextLinkProps) {
  const isExternal = external || href.startsWith('http://') || href.startsWith('https://');

  const content = (
    <>
      <span className="relative">
        {children}
        <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-current transition-all duration-200 group-hover:w-full" />
      </span>
      {withArrow && (
        <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
      )}
      {isExternal && !withArrow && (
        <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70 shrink-0" />
      )}
    </>
  );

  const baseClasses = cn(
    'group inline-flex items-center text-sm font-medium transition-colors duration-150 cursor-pointer',
    {
      'text-[#3F4083] hover:text-[#313272]': variant === 'primary',
      'text-[#475569] hover:text-[#141724]': variant === 'muted',
      'text-white hover:text-white/80': variant === 'white',
    },
    className
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClasses} {...props}>
      {content}
    </Link>
  );
}
