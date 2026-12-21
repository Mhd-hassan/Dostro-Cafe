import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Coffee,
  Handshake,
  Heart,
  Leaf,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { BRAND_ASSETS } from '../config/business';
import { GALLERY_IMAGES } from '../data/galleryData';
import { CAFE_LOCATIONS } from '../data/locationsData';
import { MENU_CATEGORIES } from '../data/menuData';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/servicesData';
import { GalleryGrid } from '../components/GalleryGrid';
import { Hero } from '../components/Hero';
import { LocationCard } from '../components/LocationCard';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';

function WhyChooseIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const cls = 'h-6 w-6 text-[#C9A45C]';
  switch (icon) {
    case 'leaf':
      return <Leaf className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'coffee':
      return <Coffee className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'heart':
      return <Heart className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export default function Home() {
  const galleryPreview = GALLERY_IMAGES.slice(0, 4);
  const featuredLocation = CAFE_LOCATIONS[0];

  return (
    <>
      <PageMeta
        title="DOSTRO CAFE — More Than Coffee. A World of Experiences."
        description="Discover DOSTRO CAFE — Friends • Food • Forever. Explore our story, hospitality services, café menu, gallery, locations, and franchise information."
      />

      {/* A. Pure Brand Intro Hero (no floating menu) */}
      <Hero />

      {/* B. Two-Panel Brand & Hospitality Row */}
      <section className="bg-[#041C16] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Panel: Welcome & Menu Invitation (Zero menu cards on homepage) */}
            <div className="flex flex-col justify-between rounded-lg border border-[#C9A45C]/35 bg-[#09271F] p-8 sm:p-10 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                  Welcome to DOSTRO
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#E6C98A] sm:text-4xl">
                  Where Every Moment Becomes Special.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
                  From freshly poured espresso classics to comforting kitchen
                  favourites, chilled refreshments, and indulgent desserts,
                  discover our full selection inside our dedicated Menu page.
                </p>

                {/* Quiet typographic category summary — no floating menu cards */}
                <p className="mt-6 border-t border-[#C9A45C]/20 pt-5 text-xs tracking-[0.12em] text-[#E6C98A]">
                  {MENU_CATEGORIES.join('  ·  ')}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
                >
                  <span>Open Our Menu</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/65 px-6 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
                >
                  <span>Our Services</span>
                </Link>
              </div>
            </div>

            {/* Right Panel: Our Story */}
            <div className="relative flex min-h-[340px] flex-col justify-center overflow-hidden rounded-lg border border-[#C9A45C]/35 bg-[#09271F] lg:col-span-6">
              <div className="absolute inset-0">
                <SafeImage
                  src={BRAND_ASSETS.interiorLounge}
                  alt="Warm glowing DOSTRO CAFE interior with emerald banquettes"
                  className="h-full w-full object-cover object-[72%_50%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#041C16]/96 via-[#041C16]/82 to-[#041C16]/25"
                />
              </div>

              <div className="relative z-10 max-w-md p-8 sm:p-10">
                <h2 className="font-display text-3xl font-medium text-[#E6C98A] sm:text-4xl">
                  Our Story
                </h2>
                <p className="mt-2 font-display text-xl italic leading-snug text-[#F6F0E4]">
                  A journey of passion, flavour and friendship.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/85">
                  DOSTRO was created around a simple idea — bringing people
                  together over great coffee, delicious food and meaningful
                  experiences.
                </p>
                <div className="mt-7">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
                  >
                    <span>Know More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Why Choose DOSTRO */}
      <section className="bg-[#063B2D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              Why Choose DOSTRO
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
              What Makes DOSTRO Special?
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-sm border border-[#C9A45C]/25 bg-[#09271F]/85 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45C]/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#041C16]">
                  <WhyChooseIcon icon={item.icon} />
                </div>
                <h3 className="mt-5 font-display text-xl font-medium text-[#F6F0E4]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EEE5D5]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Gallery Preview */}
      <section className="bg-[#09271F] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Gallery Preview
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
                Moments That Inspire.
              </h2>
            </div>

            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#C9A45C]/65 px-6 py-3 text-xs font-semibold tracking-[0.09em] text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16]"
            >
              <span>Explore Gallery</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12">
            <GalleryGrid items={galleryPreview} enableLightbox={false} />
          </div>
        </div>
      </section>

      {/* E. Locations Preview */}
      <section className="bg-[#041C16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Our Locations
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
                Find Your DOSTRO.
              </h2>
            </div>

            <Link
              to="/locations"
              className="group inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold tracking-[0.1em] text-[#E6C98A] hover:text-[#F6F0E4]"
            >
              <span>Find Our Locations</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {featuredLocation && (
            <div className="mt-12">
              <LocationCard location={featuredLocation} compact />
            </div>
          )}
        </div>
      </section>

      {/* F. Franchise Preview */}
      <section className="relative overflow-hidden bg-[#063B2D] py-20 sm:py-24">
        <div className="absolute inset-0">
          <SafeImage
            src={BRAND_ASSETS.interiorLounge}
            alt="DOSTRO CAFE hospitality atmosphere"
            className="h-full w-full object-cover opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#041C16]/95 via-[#063B2D]/90 to-[#041C16]/85"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Franchise Opportunities
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[#F6F0E4]">
                Be a Part of Our Journey.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
                Have a passion for hospitality and a vision for building
                something special? Learn more about exploring opportunities with
                DOSTRO CAFE.
              </p>
            </div>

            <Link
              to="/franchise"
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Explore Opportunities</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
