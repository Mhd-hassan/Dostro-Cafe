import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Coffee,
  Handshake,
  Heart,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONFIG,
  getTelHref,
  getWhatsAppHref,
} from '../config/business';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';

const FRANCHISE_PILLARS = [
  {
    title: 'Brand Identity',
    description:
      'A distinctive emerald-green and champagne-gold aesthetic built around warmth, friendship, and refined café presentation.',
    icon: Award,
  },
  {
    title: 'Café Experience',
    description:
      'Inviting interior atmosphere designed to encourage relaxed conversations, comfort, and memorable everyday moments.',
    icon: Sparkles,
  },
  {
    title: 'Hospitality Philosophy',
    description:
      'A guest-first mindset grounded in sincerity, consistency, and welcoming service across every visit.',
    icon: Heart,
  },
  {
    title: 'Food & Beverage Concept',
    description:
      'A versatile showcase spanning coffee, chilled beverages, comforting café fare, shareable snacks, and desserts.',
    icon: Coffee,
  },
  {
    title: 'Business Partnership Opportunities',
    description:
      'An open invitation to hospitality-minded entrepreneurs interested in exploring future collaboration directly with our team.',
    icon: Handshake,
  },
];

export default function Franchise() {
  return (
    <>
      <PageMeta
        title="Franchise Opportunities — DOSTRO CAFE"
        description="Explore partnership and franchise opportunities with DOSTRO CAFE. Contact our team directly to discuss brand details and collaboration."
      />

      <PageHero
        kicker="Franchise Opportunities"
        title="Be a Part of Our"
        accentTitle="Global Journey."
        description="Join the DOSTRO CAFE family and explore opportunities to grow with a memorable hospitality brand."
        image={BRAND_ASSETS.interiorLounge}
        imageAlt="Elegant interior of DOSTRO CAFE welcoming future hospitality partners"
        imagePosition="object-[68%_45%]"
      />

      {/* A. Introduction */}
      <section className="bg-[#09271F] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                Partner With DOSTRO
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-[#F6F0E4]">
                Built Around People, Flavour &amp; Genuine Hospitality.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
                <p>
                  DOSTRO CAFE celebrates the timeless idea of{' '}
                  <span className="text-[#E6C98A]">
                    Friends • Food • Forever
                  </span>
                  . We welcome conversations with passionate entrepreneurs and
                  hospitality operators who appreciate warm design, thoughtful
                  menu presentation, and community-centered café spaces.
                </p>
                <p>
                  Every franchise enquiry is handled personally through direct
                  dialogue so requirements, market suitability, and commercial
                  details are shared accurately and transparently.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#041C16]">
                <div className="aspect-[4/3] w-full">
                  <SafeImage
                    src={BRAND_ASSETS.heroCafe}
                    alt="Signature cappuccino and butter croissant presentation at DOSTRO CAFE"
                    className="h-full w-full object-cover object-[64%_75%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Why Explore DOSTRO */}
      <section className="relative overflow-hidden bg-[#041C16] py-20 sm:py-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-20 top-1/2 hidden h-[28rem] w-[28rem] -translate-y-1/2 text-[#C9A45C]/10 lg:block"
          fill="none"
        >
          <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="140"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="4 6"
          />
          <ellipse cx="200" cy="200" rx="185" ry="70" stroke="currentColor" strokeWidth="0.75" />
          <ellipse cx="200" cy="200" rx="70" ry="185" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              Why Explore DOSTRO
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#F6F0E4]">
              Five Pillars of Our Concept.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FRANCHISE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-sm border border-[#C9A45C]/25 bg-[#09271F]/85 p-7 transition-colors hover:border-[#C9A45C]/55"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#041C16] text-[#C9A45C]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium text-[#E6C98A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#EEE5D5]/75">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Franchise Enquiry Information */}
      <section className="bg-[#063B2D] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
            Franchise Enquiry Information
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[#F6F0E4]">
            Interested in Partnering With Us?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
            We do not publish estimated fees, investment figures, or projected
            returns online. Please reach out directly through our Contact page
            with your city, background, and vision so our team can respond with
            verified information.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact?type=Franchise+Enquiry"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-8 py-4 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            {getWhatsAppHref(
              'Hello DOSTRO CAFE! I would like to enquire about franchise opportunities.',
            ) && (
              <a
                href={
                  getWhatsAppHref(
                    'Hello DOSTRO CAFE! I would like to enquire about franchise opportunities.',
                  ) ?? undefined
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/70 px-7 py-4 text-xs font-semibold tracking-[0.09em] text-[#E6C98A] transition-colors hover:bg-[#041C16]/45"
              >
                <span>WhatsApp Franchise Desk</span>
              </a>
            )}
            {getTelHref() && (
              <a
                href={getTelHref() ?? undefined}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/50 px-7 py-4 text-xs font-semibold tracking-[0.09em] text-[#F6F0E4] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
              >
                <span>Call {BUSINESS_CONFIG.contact.phone}</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
