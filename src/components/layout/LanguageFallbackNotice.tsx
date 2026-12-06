'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import type { ResponseMeta } from '@/types/cms';
import {
  LOCALE_LABELS,
  DEFAULT_LOCALE,
  type SupportedLocale,
} from '@/config/constants';

interface LanguageFallbackNoticeProps {
  meta?: ResponseMeta | null;
  currentLocale: SupportedLocale;
}

export function LanguageFallbackNotice({
  meta,
  currentLocale,
}: LanguageFallbackNoticeProps) {
  const pathname = usePathname();

  // Only show notice if user requested a non-English locale and the content is a fallback to English
  if (currentLocale === DEFAULT_LOCALE) {
    return null;
  }

  const isFallback =
    meta?.is_fallback === true ||
    meta?.content_language === 'en' ||
    !meta?.content_language;

  if (!isFallback) {
    return null;
  }

  const targetLang = LOCALE_LABELS[currentLocale]?.name || currentLocale;

  // Build direct switch link back to default English route
  const englishPath = pathname
    ? pathname.replace(new RegExp(`^/${currentLocale}`), `/${DEFAULT_LOCALE}`)
    : `/${DEFAULT_LOCALE}`;

  return (
    <aside
      aria-label="Language availability notice"
      className="w-full bg-[#F1F5F9] border-b border-[#CBD5E1] py-2 px-4 text-xs text-[#334155] relative z-40"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Globe className="w-3.5 h-3.5 text-[#1E4D8C] shrink-0" aria-hidden="true" />
          <span>
            Translation for <strong>{targetLang}</strong> is in progress. Content is temporarily displayed in English.
          </span>
        </div>
        <Link
          href={englishPath}
          className="font-semibold text-[#1E4D8C] hover:text-[#0B1E36] hover:underline shrink-0 inline-flex items-center gap-1"
        >
          <span>View Primary English Version</span>
          <span aria-hidden="true" className="rtl:rotate-180 inline-block">→</span>
        </Link>
      </div>
    </aside>
  );
}
