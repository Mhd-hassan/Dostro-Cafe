import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../config/business';
import { BRAND_PILLARS, CORE_VALUES } from '../data/servicesData';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us — DOSTRO CAFE | Friends • Food • Forever"
        description="Discover the story, mission, vision, philosophy, core values, and warm hospitality experience behind DOSTRO CAFE."
      />

      {/* A. About Hero */}
      <PageHero
        kicker="About Us"
        title="More Than Coffee."
        accentTitle="A World of Experiences."
        description="Discover the passion, people and philosophy behind DOSTRO CAFE."
        image={BRAND_ASSETS.interiorLounge}
        imageAlt="Elegant deep emerald velvet seating and warm pendant lighting at DOSTRO CAFE"
      />

      {/* B. Our Story */}
      <section className="bg-[#09271F] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Our Story
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
                A Journey of Passion, Flavour and Friendship.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
                <p>
                  DOSTRO CAFE is built on a love for unhurried coffee, freshly
                  prepared food, and the genuine warmth of shared company.
                  Whether meeting an old friend, spending quiet time with a
                  book, or gathering with family around the table, every visit
                  is meant to feel welcoming and comfortable.
                </p>
                <p>
                  From the deep emerald tones and warm brass lighting of our
                  spaces to the aromas of espresso and fresh patisserie, every
                  touchpoint is guided by a passion for hospitality. We focus
                  not only on what is served in the cup or on the plate, but on
                  how every guest feels while they stay.
                </p>
                <p>
                  At its heart, DOSTRO celebrates simple moments made
                  memorable — sincere conversation, thoughtful flavours, and
                  spaces people love returning to.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#041C16]">
                <div className="aspect-[4/3] w-full">
                  <SafeImage
                    src={BRAND_ASSETS.artisanPizza}
                    alt="Freshly prepared artisan food served on warm walnut wood"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C & D. Mission & Vision */}
      <section className="bg-[#041C16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-8 sm:p-10">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Our Mission
              </p>
              <div className="gold-hairline my-5 w-20" aria-hidden="true" />
              <p className="font-display text-2xl font-medium leading-snug text-[#F6F0E4]">
                &ldquo;To create welcoming experiences through delicious food,
                exceptional coffee and genuine hospitality.&rdquo;
              </p>
            </div>

            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-8 sm:p-10">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Our Vision
              </p>
              <div className="gold-hairline my-5 w-20" aria-hidden="true" />
              <p className="font-display text-2xl font-medium leading-snug text-[#F6F0E4]">
                &ldquo;To build memorable café experiences where people connect
                and create lasting memories.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E. Our Philosophy */}
      <section className="bg-[#063B2D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              Our Philosophy
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-medium text-[#E6C98A]">
              Friends • Food • Forever
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                word: 'Friends',
                meaning: 'Celebrating friendship and meaningful connections.',
              },
              {
                word: 'Food',
                meaning: 'Bringing people together through delightful flavours.',
              },
              {
                word: 'Forever',
                meaning: 'Creating memories and experiences worth remembering.',
              },
            ].map((item, idx) => (
              <div
                key={item.word}
                className="flex flex-col items-center rounded-sm border border-[#C9A45C]/25 bg-[#09271F]/80 px-7 py-10 text-center"
              >
                <span className="text-xs font-medium tabular-nums tracking-[0.2em] text-[#C9A45C]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-3xl font-medium text-[#F6F0E4]">
                  {item.word}
                </h3>
                <div className="gold-hairline my-5 w-16" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#EEE5D5]/80">
                  {item.meaning}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Core Values */}
      <section className="bg-[#09271F] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              What Guides Us
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
              Our Core Values.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-sm border border-[#C9A45C]/20 bg-[#041C16]/75 p-7 transition-colors hover:border-[#C9A45C]/50"
              >
                <h3 className="font-display text-xl font-medium text-[#E6C98A]">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EEE5D5]/75">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G & H. Brand Experience + CTA */}
      <section className="bg-[#041C16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#09271F]">
                <div className="aspect-[4/3] w-full">
                  <SafeImage
                    src={BRAND_ASSETS.chocolateCake}
                    alt="Decadent chocolate truffle cake slice served with brushed gold fork"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Our Brand Experience
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
                Crafted Across Every Sense.
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {BRAND_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t border-[#C9A45C]/30 pt-5"
                  >
                    <h3 className="font-display text-lg font-medium text-[#E6C98A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#EEE5D5]/75">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-[#C9A45C]/65 px-7 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
                >
                  View Our Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
