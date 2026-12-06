import React from 'react';
import { sanitizeHtml } from '@/lib/utils/sanitizeHtml';
import { cn } from '@/lib/utils/cn';

interface RichTextProps {
  content: string | null | undefined;
  className?: string;
}

export function RichText({ content, className }: RichTextProps) {
  if (!content) return null;

  const sanitized = sanitizeHtml(content);

  return (
    <div
      className={cn(
        'max-w-none text-[#334155]',
        // Heading styles
        '[&_h1]:text-3xl [&_h1]:sm:text-4xl [&_h1]:font-serif [&_h1]:font-bold [&_h1]:text-[#0B1E36] [&_h1]:tracking-tight [&_h1]:mb-6',
        '[&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-serif [&_h2]:font-semibold [&_h2]:text-[#0B1E36] [&_h2]:tracking-tight [&_h2]:mt-10 [&_h2]:mb-4',
        '[&_h3]:text-xl [&_h3]:sm:text-2xl [&_h3]:font-serif [&_h3]:font-semibold [&_h3]:text-[#0B1E36] [&_h3]:tracking-tight [&_h3]:mt-8 [&_h3]:mb-3',
        // Paragraph styles
        '[&_p]:text-base [&_p]:sm:text-lg [&_p]:leading-relaxed [&_p]:mb-6 [&_p]:font-light [&_p]:text-[#334155]',
        // Link styles
        '[&_a]:text-[#1E4D8C] [&_a]:underline [&_a]:font-medium hover:[&_a]:text-[#0B1E36] [&_a]:transition-colors',
        // List styles
        '[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mb-6 [&_ul]:text-base [&_ul]:text-[#334155]',
        '[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:mb-6 [&_ol]:text-base [&_ol]:text-[#334155]',
        '[&_li]:leading-relaxed',
        // Blockquote styles
        '[&_blockquote]:border-l-4 [&_blockquote]:border-[#1E4D8C] [&_blockquote]:bg-[#F8FAFC] [&_blockquote]:p-5 [&_blockquote]:italic [&_blockquote]:text-[#475569] [&_blockquote]:my-8 [&_blockquote]:rounded-r-xl',
        // Code / pre styles
        '[&_pre]:bg-[#0B1E36] [&_pre]:text-white [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:my-6 [&_pre]:text-sm',
        '[&_code]:font-mono [&_code]:bg-[#F1F5F9] [&_code]:text-[#0B1E36] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded',
        // Image styles
        '[&_img]:rounded-2xl [&_img]:shadow-md [&_img]:my-8 [&_img]:border [&_img]:border-[#E2E8F0] [&_img]:w-full [&_img]:object-cover',
        // Table styles
        '[&_table]:w-full [&_table]:border-collapse [&_table]:my-6',
        '[&_th]:border-b [&_th]:border-[#CBD5E1] [&_th]:p-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-[#0B1E36]',
        '[&_td]:border-b [&_td]:border-[#E2E8F0] [&_td]:p-3 [&_td]:text-sm [&_td]:text-[#475569]',
        className
      )}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
