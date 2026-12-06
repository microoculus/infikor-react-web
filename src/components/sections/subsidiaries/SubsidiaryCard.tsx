'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { SubsidiaryRecord } from '@/types/cms';

interface SubsidiaryCardProps {
  record: SubsidiaryRecord;
  readMoreLabel?: string;
  locale?: string;
}

export function SubsidiaryCard({
  record,
  readMoreLabel = 'Read more',
  locale = 'en',
}: SubsidiaryCardProps) {
  const imageSrc = record.logo_url || '/img/sky.jpg';
  const isRemote = imageSrc.startsWith('http://') || imageSrc.startsWith('https://');
  const rawDetailUrl = record.detail_url || (record.domain ? `https://${record.domain.replace(/^https?:\/\//i, '')}` : '#');
  const detailUrl =
    rawDetailUrl.startsWith('/') && !rawDetailUrl.startsWith(`/${locale}/`)
      ? `/${locale}${rawDetailUrl}`
      : rawDetailUrl;

  return (
    <div className="flex flex-col bg-transparent border-0 select-none group">
      {/* Card Image matching .card-item-1 .card-img */}
      <div className="relative w-full aspect-16/10 overflow-hidden bg-slate-50">
        {record.domain ? (
          <a
            href={record.domain.startsWith('http') ? record.domain : `https://${record.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block w-full h-full"
          >
            <Image
              src={imageSrc}
              alt={record.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
              unoptimized={isRemote}
            />
          </a>
        ) : (
          <Image
            src={imageSrc}
            alt={record.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-center group-hover:scale-102 transition-transform duration-300"
            unoptimized={isRemote}
          />
        )}
      </div>

      {/* Card Body matching .card-item-1 .card-body with RTL support via text-start */}
      <div className="pt-4 pb-2 flex flex-col space-y-1 text-start">
        <h5 className="secondary-font text-base sm:text-lg font-medium text-[#06060B] mb-0 leading-snug">
          {record.name}
        </h5>

        {typeof record.location === 'string' && record.location && (
          <p className="text-xs sm:text-sm text-[#575757] mb-1 font-normal">
            {record.location}
          </p>
        )}

        {record.description && (
          <p className="text-xs font-normal text-[#212529] leading-snug line-clamp-3 mb-2">
            {record.description}
          </p>
        )}

        <div>
          {detailUrl.startsWith('http') ? (
            <a
              href={detailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#3F4083] hover:underline hover:text-[#06060B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap group/link"
            >
              <span>{readMoreLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" />
            </a>
          ) : (
            <Link
              href={detailUrl}
              className="text-xs font-medium text-[#3F4083] hover:underline hover:text-[#06060B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap group/link"
            >
              <span>{readMoreLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
