const isStaticExport = process.env.STATIC_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStaticExport
    ? {
        output: 'export',
        distDir: '.next-export',
        trailingSlash: true,
      }
    : {}),
  images: {
    ...(isStaticExport ? { unoptimized: true } : {}),
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cms.infikor.com',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'cms.infikor.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'infikor.com',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'infikor.com',
        pathname: '/**',
      },
    ],
  },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: '/:path*',
              headers: [
                {
                  key: 'X-DNS-Prefetch-Control',
                  value: 'on',
                },
                {
                  key: 'Strict-Transport-Security',
                  value: 'max-age=63072000; includeSubDomains; preload',
                },
                {
                  key: 'X-Content-Type-Options',
                  value: 'nosniff',
                },
                {
                  key: 'X-Frame-Options',
                  value: 'DENY',
                },
                {
                  key: 'Referrer-Policy',
                  value: 'strict-origin-when-cross-origin',
                },
                {
                  key: 'Permissions-Policy',
                  value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
                },
              ],
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
