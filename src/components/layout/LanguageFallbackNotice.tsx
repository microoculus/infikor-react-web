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
  meta: _meta,
  currentLocale: _currentLocale,
}: LanguageFallbackNoticeProps) {
  // Fallback notice banner disabled per user request
  return null;
}
