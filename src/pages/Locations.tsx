import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_CONFIG, isSafeHttpUrl } from '../config/business';
import { CAFE_LOCATIONS } from '../data/locationsData';
import { LocationCard } from '../components/LocationCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

export default function Locations() {
  const embedUrl = isSafeHttpUrl(BUSINESS_CONFIG.contact.googleMapsEmbedUrl)
    ? BUSINESS_CONFIG.contact.googleMapsEmbedUrl
    : null;

  return (
    <>
      <PageMeta
        title="Our Locations — DOSTRO CAFE"
        description="Find your nearest DOSTRO CAFE. Browse branch information, operating hours, contact numbers, and Google Maps directions once confirmed."
      />

      <PageHero
        kicker="Our Locations"
        title="Find Your DOSTRO."
        description="Discover the DOSTRO experience at a location near you."
        image={BRAND_ASSETS.interiorLounge}
        imageAlt="Welcoming emerald and brass lounge inside DOSTRO CAFE"
      />

      <section className="bg-[#041C16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="space-y-8">
            {CAFE_LOCATIONS.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>

          {/* Optional Map Embed */}
          <div className="mt-14 overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#09271F]">
            <div className="border-b border-[#C9A45C]/20 p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Directions &amp; Map
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4] sm:text-3xl">
                Plan Your Visit
              </h2>
            </div>

            {embedUrl ? (
              <div className="aspect-[16/9] w-full bg-[#041C16]">
                <iframe
                  title="DOSTRO CAFE locations map"
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <MapPin
                  className="h-10 w-10 text-[#C9A45C]/70"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="mt-4 font-display text-xl text-[#F6F0E4]">
                  Verified Google Map Pending Outlet Confirmation
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[#EEE5D5]/70">
                  Add verified branch addresses and your Google Maps embed URL in{' '}
                  <span className="text-[#E6C98A]">src/config/business.ts</span>{' '}
                  and{' '}
                  <span className="text-[#E6C98A]">src/data/locationsData.ts</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#063B2D] py-20">
        <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
          <h2 className="font-display text-3xl font-medium text-[#F6F0E4] sm:text-4xl">
            Want to Open a DOSTRO in Your City?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/80 sm:text-base">
            Explore partnership and franchise opportunities with our brand.
          </p>
          <div className="mt-8">
            <Link
              to="/franchise"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm bg-[#C9A45C] px-8 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Explore Franchise</span>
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
