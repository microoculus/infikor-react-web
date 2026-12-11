import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPosts } from '@/lib/cms/services';
import { constructMetadata } from '@/lib/seo/metadata';
import { Container } from '@/components/ui/Container';
import { InnerBanner } from '@/components/layout/InnerBanner';
import { BlogCard } from '@/components/blog/BlogCard';
import { LanguageFallbackNotice } from '@/components/layout/LanguageFallbackNotice';
import { EmptyState } from '@/components/ui/EmptyState';
import { Newspaper } from 'lucide-react';
import {
  isValidLocale,
  DEFAULT_LOCALE,
  type SupportedLocale,
} from '@/config/constants';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? (locale as SupportedLocale) : DEFAULT_LOCALE;

  return constructMetadata(
    {
      title: 'Blog & News | INFIKOR Holdings',
      description:
        'Authoritative updates on therapeutic breakthroughs, clinical trials, regulatory approvals, and strategic expansions across our pharmaceutical portfolio.',
      canonical: `https://infikor.com/${validLocale}/blog`,
      open_graph: {
        title: 'Blog & News | INFIKOR Holdings',
        description:
          'Authoritative updates on therapeutic breakthroughs, clinical trials, and corporate milestones.',
        url: `https://infikor.com/${validLocale}/blog`,
      },
    },
    'Blog & News | INFIKOR Holdings',
    { subpath: `/${validLocale}/blog` }
  );
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;

  // Retrieve published posts from CMS API (or validated fixture)
  const postsResult = await getPosts(validLocale);
  const posts = postsResult.data || [];

  // JSON-LD ItemList Schema
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: posts.map((post, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `https://infikor.com/${validLocale}/blog/${post.slug}`,
      name: post.title,
    })),
  };

  return (
    <div>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Language Fallback Notice */}
      <LanguageFallbackNotice
        meta={{ content_language: 'en', is_fallback: validLocale !== DEFAULT_LOCALE }}
        currentLocale={validLocale}
      />

      {/* Inner Banner matching already-ui */}
      <InnerBanner title="Blog & News" bgImage="/img/banner03.jpg" />

      {/* Content Area matching already-ui row gy-5 / col-6 col-md-4 */}
      <section className="w-full py-16 sm:py-20 lg:py-24 bg-white">
        <Container size="default">
          {posts.length === 0 ? (
            <EmptyState
              icon={<Newspaper className="w-12 h-12 text-[#94A3B8]" />}
              title="No Articles Published Yet"
              description="New corporate insights and industry updates will appear here once published."
              actionHref={`/${validLocale}`}
              actionLabel="Return to Homepage"
            />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} locale={validLocale} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
