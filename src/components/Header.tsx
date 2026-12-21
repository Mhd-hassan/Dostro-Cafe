import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_CONFIG } from '../config/business';
import { DesktopNavigation, MobileNavigation } from './Navigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidHeader = isScrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'border-b border-[#C9A45C]/25 bg-[#041C16]/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#041C16]/85 via-[#041C16]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-8 xl:gap-8 xl:px-10">
        {/* Left: Official DOSTRO CAFE Logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap"
          aria-label="DOSTRO CAFE Home"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="DOSTRO CAFE official logo"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#C9A45C]/55 transition-transform duration-300 group-hover:scale-105 xl:h-11 xl:w-11"
          />
          <span className="font-display text-base font-semibold tracking-[0.14em] text-[#E6C98A] sm:text-lg xl:text-xl">
            {BUSINESS_CONFIG.brandName}
          </span>
        </Link>

        {/* Center: All 8 Independent Routes */}
        <DesktopNavigation className="hidden lg:flex" />

        {/* Right: Gold Get in Touch Button + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/contact"
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#C9A45C] px-4 py-2.5 text-xs font-semibold tracking-[0.07em] text-[#041C16] transition-colors duration-200 hover:bg-[#D9B66F] lg:inline-flex xl:px-5"
          >
            Get in Touch
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A45C]/35 text-[#E6C98A] transition-colors hover:bg-[#063B2D] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#C9A45C]/20 bg-[#041C16]/98 px-6 pb-8 pt-3 backdrop-blur-xl lg:hidden"
          >
            <MobileNavigation onNavigate={() => setMobileOpen(false)} />
            <div className="mt-5">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-sm bg-[#C9A45C] px-6 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
              >
                Get in Touch
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
