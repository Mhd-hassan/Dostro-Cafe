import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChefHat, ChevronDown, ChevronUp, Coffee, Info, Sparkles } from 'lucide-react';
import { BRAND_ASSETS } from '../config/business';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/menuData';
import { MenuCard } from '../components/MenuCard';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';

type MenuFilter = 'Popular' | MenuCategory | 'All';

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('Popular');
  const [showAllPopularExpanded, setShowAllPopularExpanded] = useState(false);

  const popularItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.popular),
    [],
  );

  const remainingCategories = useMemo(() => {
    if (activeFilter === 'All') return MENU_CATEGORIES;
    if (activeFilter === 'Popular') {
      return showAllPopularExpanded ? MENU_CATEGORIES : [];
    }
    return [activeFilter];
  }, [activeFilter, showAllPopularExpanded]);

  const handleSelectFilter = (filter: MenuFilter) => {
    setActiveFilter(filter);
    if (filter !== 'Popular') {
      setShowAllPopularExpanded(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Our Menu — DOSTRO CAFE | Popular Picks, Ingredients & Guide"
        description="Explore DOSTRO CAFE popular picks first, then view our full menu across Coffee, Beverages, Food, Snacks, and Desserts. Select any item to open its full ingredients and preparation guide page."
      />

      <PageHero
        kicker="Our Menu"
        title="A Delightful Blend"
        accentTitle="of Flavours."
        description="Start with our most popular café selections below, then select View More to explore the entire menu. Open any dish or beverage for its dedicated ingredients, preparation requirements, flavour notes, pairings, and allergen guide page."
        image={BRAND_ASSETS.heroCafe}
        imageAlt="Cappuccino latte art and croissant showcasing DOSTRO CAFE flavours"
        imagePosition="object-[65%_70%]"
      />

      {/* Informative Taste & Guide Strip */}
      <section className="border-b border-[#C9A45C]/20 bg-[#041C16] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:text-left">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C98A]">
                  Popular Picks First
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#EEE5D5]/70">
                  Suggested house favourites appear first for effortless discovery.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ChefHat className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C98A]">
                  Dedicated Item Pages
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#EEE5D5]/70">
                  Tap any item to open its own page with full ingredients and requirements.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C98A]">
                  Pairings &amp; Allergens
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#EEE5D5]/70">
                  Every item includes dietary notes, flavour profile, and suggested pairings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#063B2D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* Interactive Menu Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          >
            {(['Popular', ...MENU_CATEGORIES, 'All'] as const).map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(tab)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.07em] transition-all duration-200 ${
                    isActive
                      ? 'border-[#C9A45C] bg-[#C9A45C] text-[#041C16] shadow-[0_6px_18px_rgba(201,164,92,0.2)]'
                      : 'border-[#C9A45C]/30 bg-[#09271F]/70 text-[#EEE5D5] hover:border-[#C9A45C]/70 hover:text-[#E6C98A]'
                  }`}
                >
                  {tab === 'Popular'
                    ? 'Popular Picks'
                    : tab === 'All'
                    ? 'Full Menu'
                    : tab}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${showAllPopularExpanded}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 space-y-16"
            >
              {/* Popular Suggestions Section */}
              {activeFilter === 'Popular' && (
                <div>
                  <div className="mb-7 flex flex-col items-start justify-between gap-2 border-b border-[#C9A45C]/35 pb-3 sm:flex-row sm:items-baseline">
                    <div>
                      <h2 className="font-display text-2xl font-medium text-[#E6C98A] sm:text-3xl">
                        Suggested Popular Selections
                      </h2>
                      <p className="mt-1 text-xs text-[#EEE5D5]/70">
                        Curated crowd favourites across coffee, chilled drinks, food, snacks, and desserts.
                      </p>
                    </div>
                    <span className="shrink-0 text-xs tracking-[0.12em] text-[#EEE5D5]/65">
                      {popularItems.length} popular picks
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {popularItems.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        variant={item.image ? 'photo' : 'editorial'}
                      />
                    ))}
                  </div>

                  <div className="mt-12 flex flex-col items-center gap-3 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAllPopularExpanded((prev) => !prev)}
                      className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-8 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#041C16] shadow-[0_8px_24px_rgba(201,164,92,0.22)] transition-colors hover:bg-[#D9B66F]"
                    >
                      <span>
                        {showAllPopularExpanded
                          ? 'Show Fewer Items'
                          : `View More (${MENU_ITEMS.length} Total Items)`}
                      </span>
                      {showAllPopularExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    {!showAllPopularExpanded && (
                      <p className="text-xs text-[#EEE5D5]/65">
                        Expand to browse all {MENU_CATEGORIES.length} café categories with full ingredient guides.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Categorized Menu Items */}
              {remainingCategories.map((category) => {
                const items = MENU_ITEMS.filter(
                  (item) => item.category === category,
                );
                return (
                  <section key={category}>
                    <div className="mb-7 flex items-baseline justify-between border-b border-[#C9A45C]/35 pb-3">
                      <div className="flex items-center gap-2.5">
                        <Coffee className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
                        <h2 className="font-display text-2xl font-medium text-[#E6C98A] sm:text-3xl">
                          {category}
                        </h2>
                      </div>
                      <span className="text-xs tracking-[0.12em] text-[#EEE5D5]/65">
                        {items.length} selections
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => (
                        <MenuCard
                          key={item.id}
                          item={item}
                          variant={item.image ? 'photo' : 'editorial'}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <p className="mt-14 text-center text-xs leading-relaxed text-[#EEE5D5]/60">
            Menu selections, ingredients, and preparation requirements are
            presented as an informational hospitality guide. Seasonal
            availability and final approved pricing are confirmed in-café.
          </p>
        </div>
      </section>

      {/* Menu Enquiry CTA */}
      <section className="bg-[#041C16] py-20">
        <div className="mx-auto max-w-2xl px-6 text-center sm:px-8">
          <h2 className="font-display text-3xl font-medium text-[#F6F0E4] sm:text-4xl">
            Have a Question About Our Menu?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/80 sm:text-base">
            Reach out to ask about ingredients, allergen options, or seasonal
            specials at DOSTRO CAFE.
          </p>
          <div className="mt-8">
            <Link
              to="/contact?type=Menu+Enquiry"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C9A45C] px-8 py-3.5 text-xs font-semibold tracking-[0.1em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
            >
              <span>Contact Us</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
