import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Clock,
  Info,
  Mail,
  MessageCircle,
  Phone,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  getTelHref,
  getWhatsAppHref,
} from '../config/business';
import { MENU_ITEMS } from '../data/menuData';
import { MenuCard } from '../components/MenuCard';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';

export default function MenuItemDetail() {
  const { itemId } = useParams<{ itemId: string }>();
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);

  if (!item) {
    return (
      <>
        <PageMeta
          title="Menu Item Not Found — DOSTRO CAFE"
          description="The requested menu item could not be found. Browse the full DOSTRO CAFE menu."
        />
        <section className="flex min-h-[70vh] items-center justify-center bg-[#041C16] px-6 pb-20 pt-32 text-center">
          <div className="max-w-md">
            <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
              Menu
            </p>
            <h1 className="mt-3 font-display text-3xl font-medium text-[#F6F0E4] sm:text-4xl">
              Item Not Found
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/75">
              We could not find that menu selection. Explore our full café menu
              to browse available coffee, beverages, food, snacks, and desserts.
            </p>
            <div className="mt-8">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold tracking-[0.09em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Menu</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const relatedItems = MENU_ITEMS.filter(
    (entry) => entry.id !== item.id && entry.category === item.category,
  ).slice(0, 3);

  const telHref = getTelHref();
  const whatsappHref = getWhatsAppHref(
    `Hello DOSTRO CAFE! I would like to know more about ${item.name} (${item.category}), its ingredients, and availability.`,
  );
  const email = BUSINESS_CONFIG.contact.email;
  const mailtoHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(
        `Menu Enquiry — ${item.name}`,
      )}&body=${encodeURIComponent(
        `Hello DOSTRO CAFE,\n\nI would like to know more about ${item.name} (${item.category}).`,
      )}`
    : null;

  return (
    <>
      <PageMeta
        title={`${item.name} — Ingredients & Details | DOSTRO CAFE`}
        description={`${item.name} (${item.category}): ${item.description} View key ingredients, preparation requirements, flavour profile, pairings, and allergen guidance.`}
      />

      {/* Dedicated Sub-Page Header */}
      <section className="relative overflow-hidden bg-[#041C16] pb-14 pt-28 sm:pb-16 sm:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,164,92,0.09),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <Link
            to="/menu"
            className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#E6C98A] transition-colors hover:text-[#F6F0E4]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Menu</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {item.image && (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-sm border border-[#C9A45C]/35 bg-[#09271F] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                  <div className="aspect-[4/3] w-full">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      loading="eager"
                      fallbackTitle={item.name}
                      className={`h-full w-full object-cover ${
                        item.imagePosition ?? 'object-center'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className={item.image ? 'lg:col-span-6' : 'lg:col-span-9'}>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C9A45C]">
                {item.popular ? `Popular ${item.category} Pick` : item.category}
                {' · '}
                {item.servingTemp}
                {' · '}
                {item.dietary}
              </p>

              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                <h1 className="font-display text-[clamp(2.25rem,4.8vw,3.75rem)] font-medium leading-[1.08] text-[#F6F0E4]">
                  {item.name}
                </h1>
                {item.price && (
                  <span className="text-xl font-semibold tabular-nums text-[#E6C98A]">
                    {item.price}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#EEE5D5]/85 sm:text-base">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#C9A45C]/20 py-3.5 text-xs text-[#EEE5D5]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Typical Prep: {item.prepTime}</span>
                </span>
                <span aria-hidden="true" className="text-[#C9A45C]/50">
                  ·
                </span>
                <span>{item.servingNote}</span>
              </div>

              {/* Direct Enquiry Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C9A45C] px-6 py-3 text-xs font-semibold tracking-[0.07em] text-[#041C16] transition-colors hover:bg-[#D9B66F]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                )}
                {telHref && (
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/65 px-5 py-3 text-xs font-semibold tracking-[0.07em] text-[#E6C98A] transition-colors hover:bg-[#063B2D]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{BUSINESS_CONFIG.contact.phone}</span>
                  </a>
                )}
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C9A45C]/40 px-5 py-3 text-xs font-semibold tracking-[0.07em] text-[#F6F0E4] transition-colors hover:border-[#E6C98A] hover:text-[#E6C98A]"
                  >
                    <Mail className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Culinary Information Section */}
      <section className="bg-[#063B2D] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          {/* Flavour Profile & Pairing */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-6 sm:p-7">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C9A45C]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Flavour Profile</span>
              </p>
              <p className="mt-3 font-display text-xl leading-snug text-[#F6F0E4]">
                {item.flavourProfile}
              </p>
            </div>

            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#09271F] p-6 sm:p-7">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C9A45C]">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Best Paired With</span>
              </p>
              <p className="mt-3 font-display text-xl leading-snug text-[#F6F0E4]">
                {item.bestPairedWith}
              </p>
            </div>
          </div>

          {/* Key Ingredients & Preparation Requirements */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#041C16]/85 p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-[#C9A45C]/25 pb-4">
                <Utensils className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-medium text-[#E6C98A]">
                  Key Ingredients
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#EEE5D5]/90">
                {item.ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A45C]"
                    />
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#C9A45C]/30 bg-[#041C16]/85 p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-[#C9A45C]/25 pb-4">
                <ChefHat className="h-5 w-5 text-[#C9A45C]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-medium text-[#E6C98A]">
                  Preparation Requirements
                </h2>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#EEE5D5]/90">
                {item.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A45C]"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Allergen Guidance */}
          <div className="mt-6 flex items-start gap-3 rounded-sm border border-[#C9A45C]/25 bg-[#09271F] p-5 text-sm leading-relaxed text-[#EEE5D5]/85">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#E6C98A]">Allergen Guidance</p>
              <p className="mt-1 text-xs leading-relaxed text-[#EEE5D5]/80 sm:text-sm">
                {item.allergens}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Items in the Same Category */}
      {relatedItems.length > 0 && (
        <section className="bg-[#09271F] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
                  More in {item.category}
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#F6F0E4] sm:text-3xl">
                  You May Also Like
                </h2>
              </div>
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.09em] text-[#E6C98A] hover:text-[#F6F0E4]"
              >
                <span>View All Menu Items</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedItems.map((related) => (
                <MenuCard
                  key={related.id}
                  item={related}
                  variant={related.image ? 'photo' : 'editorial'}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
