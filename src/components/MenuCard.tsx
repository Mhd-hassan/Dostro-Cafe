import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { SafeImage } from './SafeImage';

interface MenuCardProps {
  item: MenuItem;
  variant?: 'photo' | 'editorial';
}

export function MenuCard({ item, variant = 'photo' }: MenuCardProps) {
  const detailPath = `/menu/${item.id}`;

  const metaLine = [
    item.popular ? 'Popular Pick' : item.category,
    item.servingTemp,
    item.prepTime,
  ].join(' · ');

  if (variant === 'photo' && item.image) {
    return (
      <Link
        to={detailPath}
        aria-label={`View ingredients, requirements, and details for ${item.name}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#09271F] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C98A] hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-[#D9B66F]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#041C16]">
          <SafeImage
            src={item.image}
            alt={item.imageAlt ?? item.name}
            fallbackTitle={item.name}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
              item.imagePosition ?? 'object-center'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09271F]/85 to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-medium tracking-[0.08em] text-[#C9A45C]">
            {metaLine}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-medium text-[#F6F0E4] transition-colors group-hover:text-[#E6C98A]">
              {item.name}
            </h3>
            {item.price && (
              <span className="shrink-0 text-sm font-semibold tabular-nums text-[#E6C98A]">
                {item.price}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#EEE5D5]/80">
            {item.description}
          </p>
          <p className="mt-3 text-xs italic text-[#EEE5D5]/60">
            {item.dietary} · {item.ingredients.length} key ingredients
          </p>
          <span className="mt-auto inline-flex items-center gap-1 border-t border-[#C9A45C]/15 pt-3.5 text-xs font-semibold tracking-[0.06em] text-[#E6C98A]">
            <span>Ingredients, Requirements &amp; Pairing</span>
            <ChevronRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={detailPath}
      aria-label={`View ingredients, requirements, and details for ${item.name}`}
      className="group flex h-full w-full flex-col justify-between rounded-sm border border-[#C9A45C]/25 bg-[#09271F]/90 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E6C98A] hover:bg-[#063B2D]/85 focus-visible:outline-2 focus-visible:outline-[#D9B66F]"
    >
      <div className="w-full">
        <p className="text-[11px] font-medium tracking-[0.08em] text-[#C9A45C]">
          {metaLine}
        </p>
        <div className="mt-1.5 flex items-baseline justify-between gap-4 border-b border-[#C9A45C]/15 pb-3">
          <h3 className="font-display text-lg font-medium text-[#F6F0E4] transition-colors group-hover:text-[#E6C98A]">
            {item.name}
          </h3>
          {item.price && (
            <span className="shrink-0 text-sm font-semibold tabular-nums text-[#E6C98A]">
              {item.price}
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#EEE5D5]/80">
          {item.description}
        </p>
        <p className="mt-3 text-xs italic text-[#EEE5D5]/60">
          {item.dietary} · {item.ingredients.length} key ingredients
        </p>
      </div>
      <div className="mt-4 flex w-full items-center justify-between border-t border-[#C9A45C]/15 pt-3 text-xs">
        <span className="text-[#EEE5D5]/65">
          Best with {item.bestPairedWith.split(' or ')[0]}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#E6C98A]">
          <span>Details</span>
          <ChevronRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
