import { SafeImage } from './SafeImage';

interface PageHeroProps {
  kicker: string;
  title: string;
  accentTitle?: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export function PageHero({
  kicker,
  title,
  accentTitle,
  description,
  image,
  imageAlt,
  imagePosition = 'object-center',
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[48vh] items-end overflow-hidden bg-[#041C16] pb-14 pt-32 sm:min-h-[54vh] sm:pb-18">
      <div className="absolute inset-0">
        <SafeImage
          src={image}
          alt={imageAlt}
          loading="eager"
          className={`h-full w-full object-cover ${imagePosition}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041C16] via-[#041C16]/75 to-[#041C16]/55"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
            {kicker}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium leading-[1.1] text-[#F6F0E4]">
            {title}
            {accentTitle && (
              <>
                <br />
                <span className="text-[#E6C98A]">{accentTitle}</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
            {description}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/35 to-transparent"
      />
    </section>
  );
}
