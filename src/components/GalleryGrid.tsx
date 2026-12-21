import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryImage } from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface GalleryGridProps {
  items: GalleryImage[];
  enableLightbox?: boolean;
}

export function GalleryGrid({ items, enableLightbox = true }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const isWide = item.span === 'wide';
          const content = (
            <>
              <SafeImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                  item.imagePosition ?? 'object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#041C16]/85 via-[#041C16]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                <div>
                  <p className="text-xs tracking-[0.12em] text-[#C9A45C]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#F6F0E4]">
                    {item.title}
                  </p>
                </div>
                {enableLightbox && (
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#041C16]/60 text-[#E6C98A] opacity-80 transition-all duration-200 group-hover:scale-105 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </div>
            </>
          );

          const tileClass = `group relative overflow-hidden rounded-sm border border-[#C9A45C]/25 bg-[#041C16] text-left transition-all duration-300 hover:border-[#C9A45C]/70 ${
            isWide
              ? 'aspect-[16/10] sm:col-span-2 lg:col-span-2 lg:aspect-[16/9]'
              : 'aspect-[4/3]'
          }`;

          return enableLightbox ? (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in full-screen gallery`}
              className={tileClass}
            >
              {content}
            </button>
          ) : (
            <div key={item.id} className={tileClass}>
              {content}
            </div>
          );
        })}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {enableLightbox && activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#041C16]/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#09271F] text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#09271F]/90 text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#09271F]/90 text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-sm border border-[#C9A45C]/35 bg-[#09271F] shadow-2xl"
            >
              <div className="aspect-[16/10] w-full bg-[#041C16]">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  className={`h-full w-full object-cover ${
                    activeItem.imagePosition ?? 'object-center'
                  }`}
                />
              </div>
              <div className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs tracking-[0.12em] text-[#C9A45C]">
                    {activeItem.category}
                  </p>
                  <p className="mt-0.5 font-display text-xl text-[#F6F0E4]">
                    {activeItem.title}
                  </p>
                </div>
                <p className="text-xs tabular-nums text-[#EEE5D5]/65">
                  {activeIndex + 1} / {items.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
