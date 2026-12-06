import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/utils/cn';

export interface ErrorStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  message?: string;
  onRetry?: () => void;
  homeHref?: string;
}

export function ErrorState({
  className,
  title = 'Service Temporarily Unavailable',
  message = 'We encountered an error while loading this content. Please try again or return to the homepage.',
  onRetry,
  homeHref = '/',
  ...props
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-lg border border-[#FCA5A5]/60 bg-[#FEF2F2]',
        className
      )}
      role="alert"
      {...props}
    >
      <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-[#141724] mb-2">{title}</h3>
      <p className="text-sm text-[#475569] max-w-sm mb-6 leading-relaxed">
        {message}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <Button
            size="sm"
            variant="primary"
            onClick={onRetry}
            iconLeft={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Retry Connection
          </Button>
        )}
        {homeHref && (
          <Button size="sm" variant="outline" href={homeHref}>
            Return to Home
          </Button>
        )}
      </div>
    </div>
  );
}
