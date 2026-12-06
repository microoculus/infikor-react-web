'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/types/cms';
import { getPostImage } from '@/lib/cms/normalizer';
import type { SupportedLocale } from '@/config/constants';

interface BlogCardProps {
  post: Post;
  locale: SupportedLocale;
}

export function BlogCard({ post, locale }: BlogCardProps) {
  const [imgError, setImgError] = useState(false);

  const displayImage = imgError ? '/img/blog-4.jpg' : getPostImage(post);
  const isRemote = displayImage.startsWith('http://') || displayImage.startsWith('https://');

  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="group flex flex-col bg-transparent border-0 select-none transition-transform duration-200"
    >
      {/* Card Image matching .card-item-1 .card-img */}
      <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-100">
        <Image
          src={displayImage}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
          className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
          onError={() => setImgError(true)}
          unoptimized={isRemote}
        />
      </div>

      {/* Card Body matching .card-item-1 .card-body */}
      <div className="pt-4 pb-2">
        <h5 className="secondary-font text-base sm:text-lg font-medium text-[#06060B] group-hover:text-[#3F4083] transition-colors leading-snug line-clamp-3">
          {post.title}
        </h5>
      </div>
    </Link>
  );
}
