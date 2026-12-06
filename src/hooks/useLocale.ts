'use client';

import { usePathname } from 'next/navigation';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  type SupportedLocale,
} from '@/config/constants';

export function useLocale(): {
  locale: SupportedLocale;
  localeInfo: (typeof LOCALE_LABELS)[SupportedLocale];
} {
  const pathname = usePathname();
  const segment = pathname?.split('/').filter(Boolean)[0] as SupportedLocale | undefined;

  const locale = segment && SUPPORTED_LOCALES.includes(segment) ? segment : DEFAULT_LOCALE;

  return {
    locale,
    localeInfo: LOCALE_LABELS[locale],
  };
}
