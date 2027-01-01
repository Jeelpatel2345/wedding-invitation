import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryImage, Language } from '../../types/wedding';
import { SectionHeader } from '../common/SectionHeader';

interface GallerySectionProps {
  lang: Language;
  images: GalleryImage[];
  copy: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    all: string;
    couple: string;
    memories: string;
    close: string;
    prev: string;
    next: string;
  };
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, images, copy }) => {
  const [filter, setFilter] = useState<'all' | 'couple' | 'memories'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const visibleImages =
    filter === 'all' ? images : images.filter((img) => img.category === filter);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + visibleImages.length) % visibleImages.length
    );
  }, [visibleImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % visibleImages.length));
  }, [visibleImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, showNext, showPrev]);

  const tabs = [
    { key: 'all' as const, label: copy.all },
    { key: 'couple' as const, label: copy.couple },
    { key: 'memories' as const, label: copy.memories },
  ];

  return (
    <section id="gallery" className="bg-champagne/30 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          heading={copy.heading}
          subtitle={copy.subtitle}
          lang={lang}
        />

        {/* Category Tabs */}
        <div className="mb-8 flex justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setFilter(tab.key);
                setActiveIndex(null);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                filter === tab.key
                  ? 'bg-maroon text-ivory shadow-sm'
                  : 'border border-gold/50 bg-ivory-light text-brown hover:border-maroon'
              } ${lang === 'gu' ? 'gu-text text-sm' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Clean Editorial 3-Image Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleImages.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-gold/60 bg-ivory-light p-2 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={item.image_url}
                  alt={lang === 'gu' ? item.title_gu : item.title_en}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-brown/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between text-ivory">
                    <span className={`text-xs font-medium ${lang === 'gu' ? 'gu-text' : ''}`}>
                      {lang === 'gu' ? item.title_gu : item.title_en}
                    </span>
                    <Expand className="h-4 w-4 text-gold-light" />
                  </div>
                </div>
              </div>
              <div className="px-2 py-2.5">
                <p
                  className={`text-sm font-semibold text-maroon ${
                    lang === 'gu' ? 'gu-text' : 'font-serif text-base'
                  }`}
                >
                  {lang === 'gu' ? item.title_gu : item.title_en}
                </p>
                <p className={`mt-0.5 text-xs text-brown/75 ${lang === 'gu' ? 'gu-text' : ''}`}>
                  {lang === 'gu' ? item.caption_gu : item.caption_en}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && visibleImages[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (diff > 45) showPrev();
              if (diff < -45) showNext();
              setTouchStartX(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brown/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-gold/60 bg-ivory-light p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={copy.close}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-ivory shadow-md transition hover:bg-maroon-dark"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={visibleImages[activeIndex].image_url}
                alt={
                  lang === 'gu'
                    ? visibleImages[activeIndex].title_gu
                    : visibleImages[activeIndex].title_en
                }
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />

              <div className="flex items-center justify-between px-3 py-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={copy.prev}
                  className="inline-flex items-center gap-1 rounded-full border border-gold px-3 py-1 text-xs font-medium text-maroon hover:bg-champagne/40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">{copy.prev}</span>
                </button>

                <p className={`text-center text-xs font-medium text-brown sm:text-sm ${lang === 'gu' ? 'gu-text' : ''}`}>
                  {lang === 'gu'
                    ? visibleImages[activeIndex].caption_gu
                    : visibleImages[activeIndex].caption_en}
                </p>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label={copy.next}
                  className="inline-flex items-center gap-1 rounded-full border border-gold px-3 py-1 text-xs font-medium text-maroon hover:bg-champagne/40"
                >
                  <span className="hidden sm:inline">{copy.next}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
