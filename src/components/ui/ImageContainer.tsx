'use client';

import React, { useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { cn } from '@/lib/utils/cn';

export interface ImageContainerProps extends Omit<ImageProps, 'className'> {
  containerClassName?: string;
  imageClassName?: string;
  aspectRatio?: '16/9' | '4/3' | '1/1' | '21/9' | 'auto';
  radius?: 'sm' | 'md' | 'lg' | 'none';
  overlay?: boolean;
  fallbackSrc?: string;
}

export function ImageContainer({
  src,
  alt,
  containerClassName,
  imageClassName,
  aspectRatio = '16/9',
  radius = 'md',
  overlay = false,
  fallbackSrc = '/img/focus-areas-3.jpg',
  ...props
}: ImageContainerProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const finalSrc = hasError || !src ? fallbackSrc : src;

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-[#F1F5F9] border border-[#E2E8F0]/80 shadow-xs',
        {
          'aspect-16/9': aspectRatio === '16/9',
          'aspect-4/3': aspectRatio === '4/3',
          'aspect-square': aspectRatio === '1/1',
          'aspect-21/9': aspectRatio === '21/9',
          'rounded-sm': radius === 'sm',
          'rounded-md': radius === 'md',
          'rounded-lg': radius === 'lg',
        },
        containerClassName
      )}
    >
      {/* Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#E2E8F0] animate-pulse z-10" />
      )}

      <Image
        src={finalSrc}
        alt={alt || 'Corporate asset'}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={cn(
          'object-cover transition-transform duration-500 hover:scale-103',
          imageClassName
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        {...props}
      />

      {/* Subtle tint overlay if requested */}
      {overlay && (
        <div className="absolute inset-0 bg-black/25 z-20 pointer-events-none" />
      )}
    </div>
  );
}
