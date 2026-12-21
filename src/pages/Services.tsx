import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../config/business';
import { SERVICE_OFFERINGS } from '../data/servicesData';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { ServiceCard } from '../components/ServiceCard';

const SERVICE_VISUALS: Record<
  string,
  { image: string; alt: string; position?: string }
> = {
  'coffee-beverages': {
    image: BRAND_ASSETS.heroCafe,
    alt: 'Freshly poured cappuccino with rosette latte art and croissant',
    position: 'object-[64%_86%]',
  },
  'food-snacks': {
    image: BRAND_ASSETS.artisanPizza,
    alt: 'Wood-fired artisan pizza served on walnut board',
  },
  desserts: {
    image: BRAND_ASSETS.chocolateCake,
    alt: 'Layered dark chocolate ganache cake slice beside gold fork',
  },
  'dining-experience': {
    image: BRAND_ASSETS.interiorLounge,
    alt: 'Warm emerald velvet seating inside DOSTRO CAFE lounge',
  },
  'group-gatherings': {
    image: BRAND_ASSETS.heroCafe,
    alt: 'Friends conversing inside warm emerald cafe interior',
    position: 'object-[42%_42%]',
  },
  'special-occasions': {
    image: BRAND_ASSETS.chocolateCake,
    alt: 'Refined dessert presentation for intimate celebrations',
  },
  'catering-events': {
    image: BRAND_ASSETS.icedCoffee,
    alt: 'Crafted chilled coffee beverages served with brass straw',
  },
  franchise: {
    image: BRAND_ASSETS.interiorLounge,
    alt: 'Espresso bar and architectural seating showcasing DOSTRO CAFE aesthetic',
    position: 'object-[68%_45%]',
  },
};

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services & Hospitality — DOSTRO CAFE"
        description="Explore DOSTRO CAFE offerings: coffee and beverages, food and snacks, desserts, café dining, group gatherings, catering enquiries, and franchise opportunities."
      />

      <PageHero
        kicker="Services"
        title="Exceptional Flavours."
        accentTitle="Memorable Experiences."
        description="Discover everything that makes DOSTRO CAFE a destination for great food, refreshing beverages and meaningful moments."
        image={BRAND_ASSETS.heroCafe}
        imageAlt="Signature coffee and croissant inside DOSTRO CAFE"
        imagePosition="object-center"
      />

      <section className="bg-[#041C16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              Our Offerings
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
              Crafted for Every Occasion.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/80">
              Catering, group gatherings, and event hosting are offered subject
              to confirmed availability at each participating outlet.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_OFFERINGS.map((service) => {
              const visual = SERVICE_VISUALS[service.id];
              return (
                <ServiceCard
                  key={service.id}
                  service={service}
                  image={visual?.image}
                  imageAlt={visual?.alt}
                  imagePosition={visual?.position}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#063B2D] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
            Connect With Us
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[#F6F0E4]">
            Discover the DOSTRO Experience.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
            Have a question about our offerings, seating for a small group, or
            potential catering availability? Reach out to our team directly.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm bg-[#C9A45C] px-8 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-[#C9A45C]/65 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#E6C98A] transition-colors hover:bg-[#041C16]/40"
            >
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
