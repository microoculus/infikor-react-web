import { type SupportedLocale } from './constants';

export interface NavItem {
  key: string;
  label: string;
  path: string;
}

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { key: 'home', label: 'Home', path: '' },
  { key: 'about', label: 'About Us', path: '/about-us' },
  { key: 'subsidiaries', label: 'Subsidiaries', path: '/subsidiaries' },
  { key: 'blog', label: 'Blog & News', path: '/blog' },
  { key: 'contact', label: 'Contact Us', path: '/contact-us' },
] as const;

export function getLocalizedPath(path: string, locale: SupportedLocale): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return `/${locale}`;
  }
  return `/${locale}${cleanPath}`;
}
