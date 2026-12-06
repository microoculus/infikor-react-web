import React from 'react';
import { FileQuestion } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/lib/utils/cn';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  className,
  icon,
  title = 'No content available',
  description = 'There are currently no items or announcements published under this section.',
  actionLabel,
  actionHref,
  onAction,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC]',
        className
      )}
      {...props}
    >
      <div className="w-12 h-12 rounded-full bg-[#E8E9F6] text-[#3F4083] flex items-center justify-center mb-4">
        {icon || <FileQuestion className="w-6 h-6" />}
      </div>
      <h3 className="text-lg font-semibold text-[#141724] mb-2">{title}</h3>
      <p className="text-sm text-[#64748B] max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && (actionHref || onAction) && (
        <Button
          size="sm"
          variant="outline"
          href={actionHref}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
