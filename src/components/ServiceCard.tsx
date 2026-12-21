import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CakeSlice,
  CalendarHeart,
  Coffee,
  GlassWater,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import type { ServiceOffering } from '../data/servicesData';
import { SafeImage } from './SafeImage';

function ServiceIcon({ id }: { id: string }) {
  const cls = 'h-5 w-5 text-[#C9A45C]';
  switch (id) {
    case 'coffee-beverages':
      return <Coffee className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'food-snacks':
      return <UtensilsCrossed className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'desserts':
      return <CakeSlice className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'dining-experience':
      return <GlassWater className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'group-gatherings':
      return <Users className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'special-occasions':
      return <CalendarHeart className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'catering-events':
      return <Sparkles className={cls} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Building2 className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

interface ServiceCardProps {
  service: ServiceOffering;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export function ServiceCard({
  service,
  image,
  imageAlt,
  imagePosition = 'object-center',
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#C9A45C]/25 bg-[#09271F] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A45C]/60 hover:shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
      {image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#041C16]">
          <SafeImage
            src={image}
            alt={imageAlt ?? service.title}
            fallbackTitle={service.title}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${imagePosition}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09271F]/80 to-transparent"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-[#C9A45C]">
              {service.number}.
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#C9A45C]/30 bg-[#041C16]">
              <ServiceIcon id={service.id} />
            </div>
          </div>

          <h3 className="mt-4 font-display text-xl font-medium text-[#F6F0E4]">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#EEE5D5]/75">
            {service.description}
          </p>
        </div>

        <div className="mt-6 border-t border-[#C9A45C]/15 pt-4">
          {service.availabilityNote && (
            <p className="mb-3 text-[11px] text-[#EEE5D5]/55">
              {service.availabilityNote}
            </p>
          )}
          <Link
            to={`/contact?type=${encodeURIComponent(service.enquiryType)}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.07em] text-[#E6C98A] transition-colors hover:text-[#F6F0E4]"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
