'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/types/cms';
import { getPostImage } from '@/lib/cms/normalizer';
import type { SupportedLocale } from '@/config/constants';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';

interface BlogFeaturedCardProps {
  post: Post;
  locale: SupportedLocale;
}

export function BlogFeaturedCard({ post, locale }: BlogFeaturedCardProps) {
  const [imgError, setImgError] = useState(false);

  const displayImage = imgError ? '/img/blog-4.jpg' : getPostImage(post);
  const isRemote = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  const formattedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const authorName = post.author?.name || 'INFIKOR Corporate Intelligence';

  return (
    <article className="group relative rounded-2xl bg-white border border-[#E2E8F0] shadow-sm hover:border-[#1E4D8C] hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: Prominent Visual */}
        <div className="lg:col-span-6 relative aspect-16/10 sm:aspect-16/9 lg:aspect-auto min-h-[280px] lg:min-h-[420px] bg-[#F1F5F9] overflow-hidden">
          <Image
            src={displayImage}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-103"
            onError={() => setImgError(true)}
            unoptimized={isRemote}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden" />

          {/* Featured Badge */}
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1E36] text-white text-xs font-semibold shadow-md border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Featured Analysis</span>
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            {/* Meta row: Category, Date, Author */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-4">
              {post.category && (
                <span className="font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F1F5F9] text-[#1E4D8C]">
                  {post.category}
                </span>
              )}
              {formattedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <time dateTime={post.published_at}>{formattedDate}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span>{authorName}</span>
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0B1E36] tracking-tight leading-snug group-hover:text-[#1E4D8C] transition-colors mb-4">
              <Link href={`/${locale}/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h2>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-light mb-6">
                {post.excerpt}
              </p>
            )}

            {/* Tags if available */}
            {Array.isArray(post.tags) && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CTA Link */}
          <div className="pt-6 border-t border-slate-100">
            <Link
              href={`/${locale}/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D8C] hover:text-[#0B1E36] group/btn transition-colors"
            >
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
