import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_CONFIG } from '../config/business';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#041C16] pb-16 pt-28 lg:min-h-screen lg:pb-20">
      {/* Full-bleed luxury café background */}
      <div className="absolute inset-0">
        <SafeImage
          src={BRAND_ASSETS.heroCafe}
          alt="Cappuccino with rosette latte art and freshly baked croissant inside DOSTRO CAFE"
          loading="eager"
          className="h-full w-full object-cover object-[65%_65%]"
        />
        {/* Measured emerald scrims preserving clarity & luxury mood */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041C16]/95 via-[#041C16]/72 to-[#041C16]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041C16] via-transparent to-[#041C16]/45"
        />
      </div>

      {/* Pure Brand Intro — All menu items live strictly on /menu */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 inline-flex items-center gap-4"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="DOSTRO CAFE circular gold emblem"
              className="h-20 w-20 rounded-full object-cover shadow-[0_10px_30px_rgba(0,0,0,0.5)] ring-1 ring-[#C9A45C]/65 sm:h-24 sm:w-24"
            />
            <div>
              <p className="font-display text-xs tracking-[0.22em] text-[#E6C98A] sm:text-sm">
                {BUSINESS_CONFIG.tagline}
              </p>
              <div className="mt-2 h-px w-24 bg-gradient-to-r from-[#C9A45C] to-transparent" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#F6F0E4]"
          >
            More Than Coffee.
            <br />
            <span className="text-[#E6C98A]">A World of Experiences.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-display text-xl italic text-[#EEE5D5] sm:text-2xl"
          >
            {BUSINESS_CONFIG.supportingHeadline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base"
          >
            Discover the perfect blend of delicious flavours, exceptional coffee
            and unforgettable moments. At DOSTRO CAFE, every visit is an
            opportunity to connect, relax and create memories.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#041C16] shadow-[0_10px_24px_rgba(201,164,92,0.25)] transition-all duration-200 hover:bg-[#D9B66F]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/65 bg-[#041C16]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#F6F0E4] backdrop-blur-sm transition-all duration-200 hover:border-[#E6C98A] hover:bg-[#063B2D]/75 hover:text-[#E6C98A]"
            >
              <span>Explore Our Story</span>
              <PlayCircle className="h-4 w-4 text-[#E6C98A]" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/35 to-transparent"
      />
    </section>
  );
}
