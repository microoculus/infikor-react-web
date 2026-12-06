import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { MAIN_NAV_ITEMS, getLocalizedPath } from '@/config/navigation';
import { DEFAULT_LOCALE, type SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import { Container } from '@/components/ui/Container';

export interface FooterProps {
  currentLocale?: SupportedLocale;
  logoUrl?: string | null;
  companyIntro?: string | null;
  socialLinks?: Record<string, string> | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  contactAddress?: string | null;
}

export function Footer({
  currentLocale = DEFAULT_LOCALE,
  logoUrl = null,
  companyIntro = null,
  socialLinks = null,
  contactEmail = null,
  contactPhone = null,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = getTranslations(currentLocale);

  const finalLogo = logoUrl || '/images/logo-l.png';
  const finalIntro = companyIntro || t.footer.intro;
  const finalEmail = contactEmail || siteConfig.contact.email;
  const finalPhone = contactPhone || siteConfig.contact.phone;

  const socials = [
    {
      name: 'YouTube',
      url: socialLinks?.youtube || 'https://www.youtube.com',
      icon: '/images/yt-icon.svg',
    },
    {
      name: 'X (Twitter)',
      url: socialLinks?.twitter || 'https://x.com',
      icon: '/images/tw-icon.svg',
    },
    {
      name: 'Instagram',
      url: socialLinks?.instagram || 'https://www.instagram.com/sky_pharma_/',
      icon: '/images/ins-icon.svg',
    },
    {
      name: 'Facebook',
      url: socialLinks?.facebook || 'https://www.facebook.com/skypharmaworld',
      icon: '/images/facebook-icon-white.svg',
    },
  ];

  return (
    <footer className="primary-bg-color text-white mt-auto" role="contentinfo">
      {/* Main Footer Row matching already-ui */}
      <div className="py-14 sm:py-16 md:py-20 border-b border-white/10">
        <Container size="default">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            {/* Col 1 matching col-md-3 */}
            <div className="md:col-span-3 text-center md:text-start space-y-4">
              <Link href={`/${currentLocale}`} className="inline-block mb-2 md:mb-4">
                <div className="relative w-40 h-10">
                  <Image
                    src={finalLogo}
                    alt={siteConfig.name}
                    fill
                    sizes="160px"
                    className="object-contain object-left rtl:object-right"
                  />
                </div>
              </Link>

              <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed font-light">
                {finalIntro}
              </p>

              {/* Social icons row matching already-ui */}
              <div className="pt-2 flex items-center justify-center md:justify-start gap-4">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                    aria-label={s.name}
                  >
                    <Image
                      src={s.icon}
                      alt={s.name}
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Menu matching col-md-3 offset-md-3 */}
            <div className="md:col-span-3 md:col-start-7 space-y-4">
              <h5 className="secondary-font text-lg font-medium text-white mb-4">
                {t.footer.menuHeading}
              </h5>
              <ul className="space-y-2.5 text-sm">
                {MAIN_NAV_ITEMS.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={getLocalizedPath(item.path, currentLocale)}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {t.nav[item.key as keyof typeof t.nav] || item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Support matching col-md-3 */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="secondary-font text-lg font-medium text-white mb-4">
                {t.footer.supportHeading}
              </h5>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <a
                    href={`mailto:${finalEmail}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Image
                      src="/images/mail-l-icon.svg"
                      alt="Email"
                      width={16}
                      height={16}
                      className="w-4 h-4 object-contain"
                    />
                    <span>{finalEmail}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${finalPhone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Image
                      src="/images/phone-l-icon.svg"
                      alt="Phone"
                      width={16}
                      height={16}
                      className="w-4 h-4 object-contain"
                    />
                    <span>{finalPhone}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Footer Bottom Bar matching already-ui */}
      <div className="py-6 bg-black/10">
        <Container size="default">
          <div className="text-center text-xs text-white/70">
            <p className="mb-0">
              © Copyright {currentYear} - {t.footer.copyrightSuffix}
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
