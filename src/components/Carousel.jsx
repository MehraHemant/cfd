'use client';

import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from '@/icons';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const SLIDE_CLASS = 'aspect-[5/2] w-full object-cover object-center';

/**
 * slides: [{ type: 'image' | 'video', src, alt, blurDataURL }]
 * preloadFirst: set on the page's top banner so its first image starts loading immediately.
 */
export function Carousel({ slides = [], intervalTime = 7000, preloadFirst = false }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // After the page has loaded, quietly fetch the next slide so changing slides is instant.
  const [warmNext, setWarmNext] = useState(false);
  useEffect(() => {
    const start = () => setWarmNext(true);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  };


  useEffect(() => {
    if (slides.length < 2) return;
    const interval = setInterval(() => {
      goToNext();
    }, intervalTime);
    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!slides.length) return null;
  const slide = slides[currentIndex] ?? slides[0];
  const next = slides.length > 1 ? slides[(currentIndex + 1) % slides.length] : null;

  return (
    <div className="group relative mx-auto w-full">
      <div className="overflow-hidden">
        {slide.type === 'image' ? (
          <Image
            src={slide.src}
            alt={slide.alt || `Slide ${currentIndex + 1}`}
            width={2000}
            height={800}
            sizes="100vw"
            preload={preloadFirst && currentIndex === 0}
            loading={preloadFirst && currentIndex === 0 ? 'eager' : undefined}
            fetchPriority={preloadFirst && currentIndex === 0 ? 'high' : undefined}
            placeholder={slide.blurDataURL ? 'blur' : 'empty'}
            blurDataURL={slide.blurDataURL}
            className={SLIDE_CLASS}
          />
        ) : (
          <video
            key={slide.src}
            width="320"
            height="240"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className={SLIDE_CLASS}
          >
            <source src={slide.src} type="video/mp4" />
          </video>
        )}
        {warmNext && next?.type === 'image' && (
          <Image src={next.src} alt="" aria-hidden width={2000} height={800} sizes="100vw" loading="eager" className="hidden" />
        )}
      </div>
      {/* Previous Button */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 hidden h-6 w-6 -translate-y-1/2 transform rounded-full bg-gray-600/60 text-white hover:bg-gray-600 group-hover:block"
      >
        <ArrowLeftCircleIcon />
      </button>

      {/* Next Button */}
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 hidden h-6 w-6 -translate-y-1/2 transform rounded-full bg-gray-600/60 text-white hover:bg-gray-600 group-hover:block"
      >
        <ArrowRightCircleIcon />
      </button>

      {/* Indicators */}
      <div className="mb-3 mt-1 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 w-3 rounded-full max-sm:h-px ${index === currentIndex ? 'bg-blue-600' : 'bg-gray-400 hover:bg-gray-600'}`}
          ></button>
        ))}
      </div>
    </div>
  );
}
