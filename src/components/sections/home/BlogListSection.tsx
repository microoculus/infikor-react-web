import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { PageSection } from '@/types/cms';
import {
  getHeadingValue,
  getSectionValue,
  getTextValue,
  getUrlValue,
  getPostImage,
} from '@/lib/cms/normalizer';
import { Container } from '@/components/ui/Container';
import { getPosts } from '@/lib/cms/services';
import type { SupportedLocale } from '@/config/constants';
import { getTranslations } from '@/config/i18n';
import { ArrowRight } from 'lucide-react';

interface BlogListSectionProps {
  section: PageSection;
  locale: SupportedLocale;
}

export async function BlogListSection({ section, locale }: BlogListSectionProps) {
  const t = getTranslations(locale);
  const heading = getHeadingValue(section, 'heading', t.blog.latestUpdates);
  const buttonLabel = getTextValue(section, 'button_label', t.home.browseUpdates);
  const buttonUrlRaw = getUrlValue(section, 'button_url', `/${locale}/blog`);

  const targetUrl = buttonUrlRaw.includes('blog')
    ? `/${locale}/blog`
    : buttonUrlRaw;

  const postsLimitRaw = getSectionValue<number>(section, 'posts_limit', 3);
  const postsLimit = typeof postsLimitRaw === 'number' && postsLimitRaw > 0 ? postsLimitRaw : 3;

  // Fetch confirmed published posts from CMS API
  const postsResult = await getPosts(locale);
  const posts = (postsResult.data || []).slice(0, postsLimit);

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <Container size="default">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 sm:mb-12">
          <h3 className="secondary-font text-2xl sm:text-3xl lg:text-[2.25rem] font-medium primary-text-color">
            {heading || 'Latest Updates'}
          </h3>
          <Link
            href={targetUrl}
            className="inline-flex items-center gap-1.5 text-sm font-medium primary-text-color hover:underline whitespace-nowrap group/link"
          >
            <span>{buttonLabel || t.home.browseUpdates}</span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1" />
          </Link>
        </div>

        {/* 3 Blog Cards matching .card-item-1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post) => {
            const displayImg = getPostImage(post);
            const isRemote = displayImg.startsWith('http://') || displayImg.startsWith('https://');

            return (
              <Link
                key={post.id}
                href={`/${locale}/blog/${post.slug}`}
                className="group flex flex-col bg-transparent border-0 select-none"
              >
                {/* Image matching .card-item-1 .card-img */}
                <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100">
                  <Image
                    src={displayImg}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-103 transition-transform duration-300"
                    unoptimized={isRemote}
                  />
                </div>

                {/* Body matching .card-item-1 .card-body */}
                <div className="pt-4 pb-2">
                  <h5 className="secondary-font text-base sm:text-lg font-medium text-[#3F4083] group-hover:underline leading-snug line-clamp-3">
                    {post.title}
                  </h5>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
