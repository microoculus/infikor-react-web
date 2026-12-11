import React from 'react';
import { notFound } from 'next/navigation';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { getSubsidiary } from '@/lib/cms/services';
import {
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  isValidLocale,
  type SupportedLocale,
} from '@/config/constants';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== 'true') {
    return [];
  }
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;

  // Fetch subsidiary metadata from CMS (with automatic fallback to verified fixture)
  const subResult = await getSubsidiary();
  const subsidiary = subResult.data;
  const direction = (subResult as any)?.meta?.text_direction || LOCALE_LABELS[validLocale]?.dir || 'ltr';

  return (
    <div
      className="flex min-h-screen flex-col"
      lang={validLocale}
      dir={direction}
    >
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.dir = '${direction}'; document.documentElement.lang = '${validLocale}';`,
        }}
      />
      <Header
        currentLocale={validLocale}
        logoUrl={subsidiary?.media?.logo_url}
        siteName={subsidiary?.name}
        availableLanguages={subsidiary?.languages}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer
        currentLocale={validLocale}
        logoUrl={subsidiary?.media?.logo_url}
        socialLinks={subsidiary?.social_links}
        contactEmail={subsidiary?.contact?.email}
        contactPhone={subsidiary?.contact?.phone}
        contactAddress={subsidiary?.contact?.address}
      />
    </div>
  );
}
