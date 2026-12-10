'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { MAIN_NAV_ITEMS, getLocalizedPath } from '@/config/navigation';
import {
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  type SupportedLocale,
  DEFAULT_LOCALE,
} from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import { cn } from '@/lib/utils/cn';
import { dropdownVariants } from '@/components/animations/motion-variants';

export interface HeaderProps {
  currentLocale?: SupportedLocale;
  logoUrl?: string | null;
  siteName?: string;
  availableLanguages?: string[] | null;
}

export function Header({
  currentLocale = DEFAULT_LOCALE,
  logoUrl = null,
  siteName = 'INFIKOR Holdings',
  availableLanguages = null,
}: HeaderProps) {
  const pathname = usePathname();
  const t = getTranslations(currentLocale);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Derive language list dynamically from CMS subsidiary API response, falling back to supported locales
  const activeLocales: SupportedLocale[] = React.useMemo(() => {
    if (Array.isArray(availableLanguages) && availableLanguages.length > 0) {
      const valid = availableLanguages.filter((lang): lang is SupportedLocale =>
        (SUPPORTED_LOCALES as readonly string[]).includes(lang)
      );
      if (valid.length > 0) {
        return valid;
      }
    }
    return [...SUPPORTED_LOCALES];
  }, [availableLanguages]);

  const langButtonRef = useRef<HTMLButtonElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (langDropdownOpen) {
          setLangDropdownOpen(false);
          langButtonRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        }
      }
    },
    [langDropdownOpen, mobileMenuOpen]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setLangDropdownOpen(false);
  }, [pathname]);

  // Click outside listener for language dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(event.target as Node) &&
        !langButtonRef.current?.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    }
    if (langDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [langDropdownOpen]);

  // Determine active route state
  const isActive = (itemPath: string) => {
    const localized = getLocalizedPath(itemPath, currentLocale);
    if (itemPath === '') {
      return pathname === `/${currentLocale}` || pathname === `/${currentLocale}/`;
    }
    return pathname.startsWith(localized);
  };

  // Locale switcher preserving subpath
  const getSwitchedLocalePath = (targetLocale: SupportedLocale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0 && SUPPORTED_LOCALES.includes(segments[0] as SupportedLocale)) {
      segments[0] = targetLocale;
      return `/${segments.join('/')}`;
    }
    return `/${targetLocale}/${segments.join('/')}`;
  };

  const finalLogo = logoUrl || '/img/logo.png';

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-2xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo with fallback */}
          <Link
            href={`/${currentLocale}`}
            className="flex items-center shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3F4083] focus-visible:ring-offset-2 rounded-sm p-1 transition-opacity hover:opacity-90"
            aria-label={`${siteName} Homepage`}
          >
            <div className="relative w-32 h-10 sm:w-40 sm:h-12">
              <Image
                src={finalLogo}
                alt={siteName}
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-contain object-left rtl:object-right"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-sm"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.key}
                  href={getLocalizedPath(item.path, currentLocale)}
                  className={cn(
                    'relative py-2 font-medium transition-colors duration-200 hover:text-[#3F4083] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3F4083] focus-visible:ring-offset-2 rounded-sm',
                    active
                      ? 'text-[#3F4083] font-semibold'
                      : 'text-[#334155]'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  <span>{t.nav[item.key as keyof typeof t.nav] || item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#3F4083] rounded-full"
                      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeOut' }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            {/* Desktop Language Selector Dropdown */}
            <div className="relative pl-4 border-l border-[#CBD5E1]/60">
              <button
                ref={langButtonRef}
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 text-sm font-medium text-[#334155] hover:text-[#3F4083] px-2.5 py-1.5 rounded-md hover:bg-[#F8FAFC] transition-all duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3F4083] focus-visible:ring-offset-2 cursor-pointer"
                aria-expanded={langDropdownOpen}
                aria-haspopup="menu"
                aria-label={`Language selector. Current language is ${LOCALE_LABELS[currentLocale].name}`}
              >
                <Globe className="w-4 h-4 text-[#3F4083] shrink-0" aria-hidden="true" />
                <span className="font-semibold">{LOCALE_LABELS[currentLocale].nativeName}</span>
                <ChevronDown
                  className={cn(
                    'w-3.5 h-3.5 text-[#64748B] transition-transform duration-200',
                    langDropdownOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <motion.div
                    ref={langMenuRef}
                    role="menu"
                    aria-label="Languages"
                    initial={shouldReduceMotion ? { opacity: 0 } : 'hidden'}
                    animate={shouldReduceMotion ? { opacity: 1 } : 'visible'}
                    exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                    variants={dropdownVariants}
                    className="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-xl ring-1 ring-black/5 py-1.5 z-50 focus:outline-hidden border border-[#E2E8F0]"
                  >
                    <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] border-b border-[#F1F5F9]">
                      {t.header.selectLanguage}
                    </div>
                    {activeLocales.map((locale) => {
                      const info = LOCALE_LABELS[locale];
                      const isSelected = locale === currentLocale;

                      return (
                        <Link
                          key={locale}
                          href={getSwitchedLocalePath(locale)}
                          role="menuitem"
                          onClick={() => setLangDropdownOpen(false)}
                          className={cn(
                            'flex items-center justify-between px-3.5 py-2.5 text-sm transition-all duration-150 rounded-lg mx-1 my-0.5',
                            isSelected
                              ? 'text-[#3F4083] font-semibold bg-[#F2F3FA]'
                              : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#141724]'
                          )}
                          aria-current={isSelected ? 'true' : undefined}
                        >
                          <span className="flex items-center gap-2">
                            {isSelected && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#3F4083]" aria-hidden="true" />
                            )}
                            <span className={isSelected ? 'ml-0 font-medium' : 'ml-3.5'}>
                              {info.nativeName}
                            </span>
                          </span>
                          <span className="text-[11px] text-[#94A3B8] uppercase font-mono tracking-wider font-semibold">
                            {locale}
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Action Controls (Min touch target 44x44px for WCAG 2.1 AA) */}
          <div className="flex items-center gap-1 sm:gap-2 lg:hidden">
            {/* Quick Mobile Language Switcher trigger */}
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 text-xs font-semibold uppercase text-[#334155] px-2 py-1.5 rounded-md hover:bg-[#F8FAFC] active:bg-[#F1F5F9] transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3F4083]"
              aria-label={`Current language: ${currentLocale.toUpperCase()}. Click to switch language`}
              aria-expanded={langDropdownOpen}
            >
              <Globe className="w-4 h-4 text-[#3F4083] shrink-0" aria-hidden="true" />
              <span>{currentLocale}</span>
            </button>

            {/* Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#141724] hover:text-[#3F4083] hover:bg-[#F8FAFC] active:bg-[#F1F5F9] rounded-md transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#3F4083] cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Language Bar (Dropdown in mobile mode) */}
      <AnimatePresence>
        {langDropdownOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="lg:hidden border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 overflow-hidden"
          >
            <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider mb-2">
              {t.header.selectLanguage}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {activeLocales.map((locale) => (
                <Link
                  key={locale}
                  href={getSwitchedLocalePath(locale)}
                  onClick={() => setLangDropdownOpen(false)}
                  className={cn(
                    'min-h-[44px] flex items-center justify-center px-3 py-2 rounded-lg text-xs font-medium text-center border transition-all duration-150',
                    locale === currentLocale
                      ? 'bg-white border-[#3F4083] text-[#3F4083] font-bold shadow-xs ring-1 ring-[#3F4083]/20'
                      : 'bg-white border-[#CBD5E1] text-[#334155] hover:border-[#94A3B8] active:bg-gray-50'
                  )}
                >
                  {LOCALE_LABELS[locale].nativeName} ({locale.toUpperCase()})
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Mobile Drawer & Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-20 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            ref={mobileMenuRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="fixed top-20 inset-x-0 bg-white border-b border-[#E2E8F0] shadow-2xl z-50 lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto px-5 py-6 space-y-4"
          >
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
              {MAIN_NAV_ITEMS.map((item, index) => {
                const active = isActive(item.path);
                return (
                  <motion.div
                    key={item.key}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={getLocalizedPath(item.path, currentLocale)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'min-h-[44px] flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all duration-150',
                        active
                          ? 'bg-[#F2F3FA] text-[#3F4083] font-semibold'
                          : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#141724] active:bg-[#F1F5F9]'
                      )}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span>{t.nav[item.key as keyof typeof t.nav] || item.label}</span>
                      {active && <span className="w-2 h-2 rounded-full bg-[#3F4083]" />}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Quick Contact info in mobile drawer */}
            <div className="pt-4 border-t border-[#E2E8F0] flex flex-col gap-2">
              <Link
                href={`/${currentLocale}/contact-us`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[44px] flex items-center justify-center py-2.5 px-4 bg-[#3F4083] text-white text-sm font-medium rounded-xl hover:bg-[#313272] transition-colors shadow-xs"
              >
                {t.nav.contact}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export const Navbar = Header;
