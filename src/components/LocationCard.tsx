import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  getTelHref,
  getWhatsAppHref,
  isSafeHttpUrl,
} from '../config/business';
import type { CafeLocation } from '../data/locationsData';
import { SafeImage } from './SafeImage';

interface LocationCardProps {
  location: CafeLocation;
  compact?: boolean;
}

export function LocationCard({ location, compact = false }: LocationCardProps) {
  const telHref = getTelHref(location.phone);
  const whatsappHref = getWhatsAppHref(
    `Hello DOSTRO CAFE! I would like to enquire about ${location.name} location details and hours.`,
  );

  return (
    <article className="grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#09271F] lg:grid-cols-12">
      <div
        className={`relative w-full overflow-hidden lg:col-span-6 lg:aspect-auto ${
          compact ? 'aspect-[16/10] lg:min-h-[280px]' : 'aspect-[16/10] lg:min-h-[360px]'
        }`}
      >
        <SafeImage
          src={location.image}
          alt={location.imageAlt}
          fallbackTitle={location.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-[#09271F]/35"
        />
      </div>

      <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
        <p className="text-xs font-medium tracking-[0.14em] text-[#C9A45C]">
          {location.cityLabel}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4] sm:text-3xl">
          {location.name}
        </h3>

        <ul className="mt-6 space-y-3.5 text-sm text-[#EEE5D5]/85">
          <li className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
              aria-hidden="true"
            />
            <span>{location.address ?? location.addressPlaceholder}</span>
          </li>
          <li className="flex items-start gap-3">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
              aria-hidden="true"
            />
            <span>{location.hours ?? location.hoursPlaceholder}</span>
          </li>
          <li className="flex items-start gap-3">
            <Phone
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]"
              aria-hidden="true"
            />
            {telHref ? (
              <a
                href={telHref}
                className="font-medium text-[#F6F0E4] transition-colors hover:text-[#E6C98A]"
              >
                {location.phone}
              </a>
            ) : (
              <span>{location.phonePlaceholder}</span>
            )}
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {isSafeHttpUrl(location.googleMapsUrl) ? (
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Link
              to="/contact?type=Location+Enquiry"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Location Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}

          {telHref && (
            <a
              href={telHref}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#C9A45C]/65 px-5 py-3 text-xs font-semibold tracking-[0.07em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          )}

          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-[#C9A45C]/65 px-5 py-3 text-xs font-semibold tracking-[0.07em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}
        </div>

        {location.isPlaceholder && !compact && (
          <p className="mt-5 text-xs text-[#EEE5D5]/55">
            Branch address, opening hours, and Google Maps link can be edited in{' '}
            <span className="text-[#E6C98A]/85">src/data/locationsData.ts</span>{' '}
            once confirmed.
          </p>
        )}
      </div>
    </article>
  );
}
