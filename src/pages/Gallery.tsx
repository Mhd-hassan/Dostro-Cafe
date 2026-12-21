import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_CONFIG, isSafeHttpUrl } from '../config/business';
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  type GalleryCategory,
} from '../data/galleryData';
import { GalleryGrid } from '../components/GalleryGrid';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <PageMeta
        title="Gallery — DOSTRO CAFE | Moments That Inspire"
        description="Explore photography of DOSTRO CAFE interiors, coffee, food, desserts, beverages, warm ambience, and hospitality."
      />

      <PageHero
        kicker="Café Gallery"
        title="Moments That Inspire."
        description="A visual glimpse into the interiors, coffee craft, comforting food, desserts, and warm hospitality of DOSTRO CAFE."
        image={BRAND_ASSETS.interiorLounge}
        imageAlt="Curved emerald velvet seating and amber pendant lighting at DOSTRO CAFE"
      />

      <section className="bg-[#09271F] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-sm border px-4 py-2 text-xs font-semibold tracking-[0.07em] transition-all duration-200 ${
                    isActive
                      ? 'border-[#C9A45C] bg-[#C9A45C] text-[#041C16]'
                      : 'border-[#C9A45C]/30 bg-[#041C16]/70 text-[#EEE5D5] hover:border-[#C9A45C]/70 hover:text-[#E6C98A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-12">
            <GalleryGrid items={filteredItems} enableLightbox />
          </div>

          <p className="mt-8 text-center text-xs text-[#EEE5D5]/60">
            Select any image to view in full-screen lightbox. Illustrative
            hospitality photography shown until original outlet photos are
            supplied.
          </p>
        </div>
      </section>

      <section className="bg-[#041C16] py-20">
        <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
          <h2 className="font-display text-3xl font-medium text-[#F6F0E4] sm:text-4xl">
            Experience the Warmth in Person.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/80 sm:text-base">
            Explore our café offerings or reach out to plan your visit.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/menu"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>View Our Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            {(() => {
              const ig = BUSINESS_CONFIG.social.find((s) => s.id === 'instagram');
              if (!ig || !isSafeHttpUrl(ig.url)) return null;
              return (
                <a
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/65 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Follow Us on Instagram</span>
                </a>
              );
            })()}
            <Link
              to="/locations"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#C9A45C]/45 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#F6F0E4] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
            >
              Find Our Locations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
