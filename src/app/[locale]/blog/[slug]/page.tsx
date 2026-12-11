import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPosts, getPostBySlug } from '@/lib/cms/services';
import { getPostImage } from '@/lib/cms/normalizer';
import { constructMetadata } from '@/lib/seo/metadata';
import { Container } from '@/components/ui/Container';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { InnerBanner } from '@/components/layout/InnerBanner';
import { RichText } from '@/components/blog/RichText';
import { BlogCard } from '@/components/blog/BlogCard';
import { LanguageFallbackNotice } from '@/components/layout/LanguageFallbackNotice';
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Building2,
} from 'lucide-react';
import {
  isValidLocale,
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type SupportedLocale,
} from '@/config/constants';
import { MotionSection } from '@/components/animations/MotionSection';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerGroup';

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamic = 'force-dynamic';

const LOCAL_BLOG_FALLBACKS: Record<number, string> = {
  1: '/img/blogs/blog-1.jpg',
  2: '/img/blogs/blog-2.jpg',
  3: '/img/blogs/blog-3.jpg',
  4: '/img/blogs/blog-4.jpg',
};

// SSG: Pre-generate all static params for known posts
export async function generateStaticParams() {
  const postsResult = await getPosts('en');
  const posts = postsResult.data || [];

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const validLocale = isValidLocale(locale) ? (locale as SupportedLocale) : DEFAULT_LOCALE;

  const result = await getPostBySlug(slug, validLocale);
  if (!result.data || result.status !== 'ok') {
    return {
      title: 'Post Not Found | INFIKOR Holdings',
    };
  }

  const post = result.data;
  const displayImage = getPostImage(post);
  const isRemoteImage = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  return constructMetadata(
    {
      title: `${post.title} | INFIKOR Intelligence`,
      description: post.excerpt || `${post.title} — Official report from INFIKOR Holdings.`,
      canonical: `https://infikor.com/${validLocale}/blog/${post.slug}`,
      image: displayImage,
      open_graph: {
        title: post.title,
        description: post.excerpt || '',
        url: `https://infikor.com/${validLocale}/blog/${post.slug}`,
        type: 'article',
        site_name: 'INFIKOR Holdings',
      },
    },
    `${post.title} | INFIKOR Holdings`,
    {
      subpath: `/${validLocale}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.published_at,
    }
  );
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const validLocale = locale as SupportedLocale;

  // Retrieve post by slug using confirmed CMS data service
  const result = await getPostBySlug(slug, validLocale);

  if (!result.data || result.status === 'not_found') {
    notFound();
  }

  const post = result.data;

  // Retrieve sibling posts for the "Related Intelligence" section (excluding current post)
  const allPostsResult = await getPosts(validLocale);
  const relatedPosts = (allPostsResult.data || [])
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const displayImage = getPostImage(post);
  const isRemoteImage = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  const formattedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const authorName = post.author?.name || 'INFIKOR Intelligence';

  // Estimate reading time from content
  const wordCount = (post.content || '').replace(/<[^>]*>/g, '').split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  // JSON-LD NewsArticle Structured Data
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    image: [displayImage],
    datePublished: post.published_at,
    dateModified: post.updated_at || post.published_at,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'INFIKOR Holdings',
      url: 'https://infikor.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://infikor.com/img/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://infikor.com/${validLocale}/blog/${post.slug}`,
    },
  };

  return (
    <article className="min-h-screen bg-white">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Language Fallback Notice */}
      <LanguageFallbackNotice
        meta={{ content_language: 'en', is_fallback: validLocale !== DEFAULT_LOCALE }}
        currentLocale={validLocale}
      />

      {/* Inner Banner matching already-ui */}
      <InnerBanner title="Blog & News" bgImage={displayImage || '/img/banner03.jpg'} />

      {/* Main Article Content matching already-ui/blog-details1.html */}
      <div className="w-full py-16 sm:py-20 lg:py-24 bg-white">
        <Container size="default">
          <div className="max-w-4xl">
            <h2 className="secondary-font text-2xl sm:text-3xl lg:text-[2.625rem] font-normal primary-text-color leading-[1.2] mb-6 sm:mb-8">
              {post.title}
            </h2>

            {displayImage && (
              <div className="relative w-full max-w-[800px] aspect-16/10 mb-6 sm:mb-8 overflow-hidden bg-slate-100">
                <Image
                  src={displayImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 800px) 100vw, 800px"
                  className="object-cover object-center"
                  priority
                  unoptimized={isRemoteImage}
                />
              </div>
            )}

            <div className="text-base sm:text-lg leading-relaxed text-[#212529] font-normal">
              <RichText content={post.content} />
            </div>
          </div>
        </Container>
      </div>

      {/* Related Articles Section matching already-ui */}
      {relatedPosts.length > 0 && (
        <section className="w-full py-12 sm:py-16 bg-[#F8FAFC] border-t border-[#E2E8F0]">
          <Container size="default">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                <h3 className="secondary-font text-xl sm:text-2xl font-medium text-[#06060B]">
                  Recent Intelligence & News
                </h3>
                <Link
                  href={`/${validLocale}/blog`}
                  className="text-xs font-semibold text-[#3F4083] hover:underline"
                >
                  View all updates →
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                {relatedPosts.map((relPost) => (
                  <BlogCard key={relPost.id} post={relPost} locale={validLocale} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
