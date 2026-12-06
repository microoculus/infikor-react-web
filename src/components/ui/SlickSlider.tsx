'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ResponsiveSlides {
  desktop: number;
  tablet: number;
  mobile: number;
}

interface SlickSliderProps {
  children: React.ReactNode[];
  slidesToShow?: ResponsiveSlides;
  arrowTop?: string; // e.g. '24%' or '50%'
  infinite?: boolean;
  autoplay?: boolean;
  autoplaySpeed?: number;
  className?: string;
  slidePaddingPx?: number;
}

export function SlickSlider({
  children,
  slidesToShow = { desktop: 4, tablet: 3, mobile: 2 },
  arrowTop = '50%',
  infinite = false,
  autoplay = false,
  autoplaySpeed = 3000,
  className = '',
  slidePaddingPx = 15,
}: SlickSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(slidesToShow.desktop);
  const totalSlides = React.Children.count(children);

  // Resize listener to adapt slidesToShow
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setVisibleSlides(slidesToShow.mobile);
      } else if (width < 1024) {
        setVisibleSlides(slidesToShow.tablet);
      } else {
        setVisibleSlides(slidesToShow.desktop);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [slidesToShow]);

  const maxIndex = Math.max(0, totalSlides - visibleSlides);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev <= 0) {
        return infinite ? maxIndex : 0;
      }
      return prev - 1;
    });
  }, [infinite, maxIndex]);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev >= maxIndex) {
        return infinite ? 0 : maxIndex;
      }
      return prev + 1;
    });
  }, [infinite, maxIndex]);

  // Autoplay functionality
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, autoplaySpeed);
    return () => clearInterval(interval);
  }, [autoplay, autoplaySpeed, nextSlide]);

  // Touch and drag swipe handlers
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    touchStartX.current = clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    touchEndX.current = clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 40; // minimum drag distance in px
    if (diff > threshold) {
      nextSlide();
    } else if (diff < -threshold) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Check arrow visibility
  const canGoPrev = infinite || currentIndex > 0;
  const canGoNext = infinite || currentIndex < maxIndex;

  const slideWidthPct = 100 / visibleSlides;
  const translatePct = currentIndex * slideWidthPct;

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
      style={{ margin: `0 -${slidePaddingPx}px` }}
    >
      {/* Track */}
      <div
        className="flex transition-transform duration-400 ease-out will-change-transform"
        style={{
          transform: `translateX(-${translatePct}%)`,
        }}
      >
        {React.Children.map(children, (child, idx) => (
          <div
            key={idx}
            className="shrink-0"
            style={{
              width: `${slideWidthPct}%`,
              padding: `0 ${slidePaddingPx}px`,
            }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Prev Arrow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        disabled={!canGoPrev}
        style={{ top: arrowTop }}
        className={`absolute left-0 -translate-y-1/2 z-20 w-10 h-10 bg-[#3F4083] text-white flex items-center justify-center cursor-pointer transition-all duration-300 shadow-md ${
          canGoPrev
            ? 'opacity-100 hover:opacity-70 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>

      {/* Next Arrow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        disabled={!canGoNext}
        style={{ top: arrowTop }}
        className={`absolute right-0 -translate-y-1/2 z-20 w-10 h-10 bg-[#3F4083] text-white flex items-center justify-center cursor-pointer transition-all duration-300 shadow-md ${
          canGoNext
            ? 'opacity-100 hover:opacity-70 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>
    </div>
  );
}
