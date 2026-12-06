export const siteConfig = {
  name: 'INFIKOR Holdings',
  shortName: 'INFIKOR',
  tagline: 'Empowering Healthcare. Uniting Excellence. Globally.',
  description:
    'INFIKOR Holdings, headquartered in Dubai and established in 2022, is a visionary investment and strategic management group focused on advancing global healthcare.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://infikor.com',
  cms: {
    baseUrl: process.env.CMS_BASE_URL || 'https://cms.infikor.com',
    subsidiaryCode: process.env.CMS_SUBSIDIARY_CODE || 'INFIKOR-0FLEV',
  },
  contact: {
    email: 'info@infikor.com',
    phone: '+971 48760540',
    address: 'Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, UAE',
  },
  social: {
    instagram: 'https://www.instagram.com/sky_pharma_/',
    facebook: 'https://www.facebook.com/skypharmaworld',
    youtube: 'https://www.youtube.com',
    twitter: 'https://x.com',
  },
} as const;

export type SiteConfig = typeof siteConfig;
