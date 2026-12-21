import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_CONFIG,
  getTelHref,
  getWhatsAppHref,
  isSafeHttpUrl,
} from '../config/business';
import { ContactForm } from '../components/ContactForm';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

function SocialIcon({ id }: { id: 'instagram' | 'facebook' | 'youtube' | 'linkedin' }) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    case 'facebook':
      return <Facebook className="h-5 w-5" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-5 w-5" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-5 w-5" aria-hidden="true" />;
  }
}

export default function Contact() {
  const { contact, social } = BUSINESS_CONFIG;

  const telHref = getTelHref();
  const whatsappHref = getWhatsAppHref();
  const embedUrl = isSafeHttpUrl(contact.googleMapsEmbedUrl)
    ? contact.googleMapsEmbedUrl
    : null;
  const directionsUrl = isSafeHttpUrl(contact.googleMapsDirectionsUrl)
    ? contact.googleMapsDirectionsUrl
    : null;

  return (
    <>
      <PageMeta
        title="Contact Us — DOSTRO CAFE"
        description="Call or WhatsApp DOSTRO CAFE at +91 8817118863 for general enquiries, menu details, locations, gatherings, or franchise interest."
      />

      <PageHero
        kicker="Contact Us"
        title="We'd Love to Hear From You."
        description="Whether you have a question, want to visit us, plan a gathering or explore a franchise opportunity, our team would love to connect."
        image={BRAND_ASSETS.interiorLounge}
        imageAlt="Warm welcoming interior of DOSTRO CAFE"
      />

      {/* A. Contact Information */}
      <section className="bg-[#041C16] py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Clickable Phone Card */}
            <div className="rounded-sm border border-[#C9A45C]/35 bg-[#09271F] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/40 bg-[#041C16] text-[#C9A45C]">
                <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[#C9A45C]">
                Business Phone &amp; WhatsApp
              </p>
              {telHref ? (
                <a
                  href={telHref}
                  className="mt-1.5 block text-base font-semibold text-[#F6F0E4] transition-colors hover:text-[#E6C98A]"
                >
                  {contact.phone}
                </a>
              ) : (
                <p className="mt-1.5 text-sm text-[#EEE5D5]/65">
                  {contact.phonePlaceholder}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-3 text-xs">
                {telHref && (
                  <a
                    href={telHref}
                    className="font-semibold text-[#E6C98A] underline underline-offset-4 hover:text-[#F6F0E4]"
                  >
                    Call Now
                  </a>
                )}
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#E6C98A] underline underline-offset-4 hover:text-[#F6F0E4]"
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-sm border border-[#C9A45C]/25 bg-[#09271F] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#041C16] text-[#C9A45C]">
                <Mail className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[#C9A45C]">
                Business Email
              </p>
              {contact.email ? (
                <>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1.5 block break-all text-sm font-medium text-[#F6F0E4] transition-colors hover:text-[#E6C98A]"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-3 inline-block text-xs font-semibold text-[#E6C98A] underline underline-offset-4 hover:text-[#F6F0E4]"
                  >
                    Send Email
                  </a>
                </>
              ) : (
                <p className="mt-1.5 text-sm text-[#EEE5D5]/65">
                  {contact.emailPlaceholder}
                </p>
              )}
            </div>

            {/* Address Card */}
            <div className="rounded-sm border border-[#C9A45C]/25 bg-[#09271F] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#041C16] text-[#C9A45C]">
                <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[#C9A45C]">
                Business Address
              </p>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  contact.address ? 'text-[#F6F0E4]' : 'text-[#EEE5D5]/65'
                }`}
              >
                {contact.address ?? contact.addressPlaceholder}
              </p>
            </div>

            {/* Hours Card */}
            <div className="rounded-sm border border-[#C9A45C]/25 bg-[#09271F] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/35 bg-[#041C16] text-[#C9A45C]">
                <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-medium tracking-[0.12em] text-[#C9A45C]">
                Operating Hours
              </p>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  contact.hours ? 'text-[#F6F0E4]' : 'text-[#EEE5D5]/65'
                }`}
              >
                {contact.hours ?? contact.hoursPlaceholder}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. Static Contact Message Builder + Direct Call / WhatsApp */}
      <section className="bg-[#063B2D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5">
              {/* Direct Call & WhatsApp Card */}
              <div className="rounded-sm border border-[#C9A45C]/35 bg-[#09271F] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                  Direct Contact
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4]">
                  Call or Message on WhatsApp
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#EEE5D5]/75">
                  Reach our team directly on{' '}
                  <span className="font-semibold text-[#E6C98A]">
                    {contact.phone}
                  </span>{' '}
                  using the buttons below.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {whatsappHref && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#C9A45C] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    )}
                    {telHref && (
                      <a
                        href={telHref}
                        className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#C9A45C]/65 px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                    )}
                  </div>
                  {contact.email && (
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#C9A45C]/45 px-5 py-3 text-xs font-semibold tracking-[0.07em] text-[#F6F0E4] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
                    >
                      <Mail className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                      <span>Email {contact.email}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Google Maps Section */}
              <div className="overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#09271F]">
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                    Visit Us
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4]">
                    Location &amp; Directions
                  </h2>
                </div>

                {embedUrl ? (
                  <div className="aspect-[4/3] w-full bg-[#041C16]">
                    <iframe
                      title="DOSTRO CAFE location map"
                      src={embedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-y border-[#C9A45C]/15 bg-[#041C16]/85 px-6 text-center">
                    <MapPin
                      className="h-8 w-8 text-[#C9A45C]/70"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-lg text-[#F6F0E4]">
                      Map Pending Verified Address
                    </p>
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#EEE5D5]/65">
                      Add your verified Google Maps embed URL in{' '}
                      <span className="text-[#E6C98A]">src/config/business.ts</span>.
                    </p>
                  </div>
                )}

                {directionsUrl && (
                  <div className="p-5">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#C9A45C]/65 px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16]"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Social Media */}
              <div className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-6 sm:p-7">
                <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                  Social Media
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4]">
                  Follow DOSTRO CAFE
                </h2>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {social.map((item) =>
                    isSafeHttpUrl(item.url) ? (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-sm border border-[#C9A45C]/30 bg-[#041C16] px-4 py-3 text-sm text-[#F6F0E4] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
                      >
                        <span className="text-[#C9A45C]">
                          <SocialIcon id={item.id} />
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-sm border border-[#C9A45C]/15 bg-[#041C16]/60 px-4 py-3 text-sm text-[#EEE5D5]/55"
                        title={`${item.label} profile URL pending configuration`}
                      >
                        <span className="text-[#C9A45C]/55">
                          <SocialIcon id={item.id} />
                        </span>
                        <span>{item.label}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
