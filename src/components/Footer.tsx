import { Link } from 'react-router-dom';
import {
  Clock,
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

function SocialIcon({ id }: { id: 'instagram' | 'facebook' | 'youtube' | 'linkedin' }) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-4 w-4" aria-hidden="true" />;
    case 'facebook':
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  const { contact, social } = BUSINESS_CONFIG;
  const telHref = getTelHref();
  const whatsappHref = getWhatsAppHref();

  return (
    <footer className="relative bg-[#041C16] text-[#EEE5D5]">
      <div className="gold-hairline w-full" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-4">
              <img
                src={BRAND_ASSETS.logo}
                alt="DOSTRO CAFE logo"
                className="h-16 w-16 rounded-full object-cover ring-1 ring-[#C9A45C]/50"
              />
              <div>
                <p className="font-display text-xl font-semibold tracking-[0.14em] text-[#E6C98A]">
                  {BUSINESS_CONFIG.brandName}
                </p>
                <p className="mt-1 text-xs tracking-[0.12em] text-[#C9A45C]">
                  {BUSINESS_CONFIG.tagline}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#EEE5D5]/75">
              More than coffee, a world of experiences. A welcoming hospitality
              destination crafted for warm conversation, comforting food, and
              lasting memories.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {social.map((item) =>
                isSafeHttpUrl(item.url) ? (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DOSTRO CAFE on ${item.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/30 text-[#E6C98A] transition-colors hover:border-[#E6C98A] hover:bg-[#063B2D]"
                  >
                    <SocialIcon id={item.id} />
                  </a>
                ) : (
                  <span
                    key={item.id}
                    title={`${item.label} profile link pending configuration`}
                    aria-label={`${item.label} profile link pending configuration`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/20 text-[#E6C98A]/55"
                  >
                    <SocialIcon id={item.id} />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-medium tracking-wide text-[#E6C98A]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#EEE5D5]/80">
              <li>
                <Link to="/" className="transition-colors hover:text-[#E6C98A]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#E6C98A]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#E6C98A]">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#E6C98A]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-medium tracking-wide text-[#E6C98A]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#EEE5D5]/80">
              <li>
                <Link to="/menu" className="transition-colors hover:text-[#E6C98A]">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/locations" className="transition-colors hover:text-[#E6C98A]">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#E6C98A]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/franchise" className="transition-colors hover:text-[#E6C98A]">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-base font-medium tracking-wide text-[#E6C98A]">
              Get in Touch
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#EEE5D5]/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                {telHref ? (
                  <a
                    href={telHref}
                    className="font-medium text-[#F6F0E4] transition-colors hover:text-[#E6C98A]"
                  >
                    {contact.phone}
                  </a>
                ) : (
                  <span>{contact.phonePlaceholder}</span>
                )}
              </li>
              {whatsappHref && (
                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
                    aria-hidden="true"
                  />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#F6F0E4] transition-colors hover:text-[#E6C98A]"
                  >
                    WhatsApp: {contact.phone}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-[#E6C98A]"
                  >
                    {contact.email}
                  </a>
                ) : (
                  <span>{contact.emailPlaceholder}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>{contact.address ?? contact.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" aria-hidden="true" />
                <span>{contact.hours ?? contact.hoursPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-hairline mt-12 w-full opacity-55" aria-hidden="true" />

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-[#EEE5D5]/65 sm:flex-row sm:items-center">
          <p>
            © {BUSINESS_CONFIG.copyrightYear} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#E6C98A]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#E6C98A]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
