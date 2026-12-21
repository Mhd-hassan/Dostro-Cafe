/**
 * Central business configuration for DOSTRO CAFE.
 *
 * Confirmed phone & WhatsApp contact details are live below.
 * Replace remaining null / placeholder fields once verified.
 */

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/Dost_39d9c256.png',
  heroCafe: '/src/assets/images/hero_dostro_cafe_1797753918399.jpg',
  interiorLounge: '/src/assets/images/cafe_interior_ambience_1797753918635.jpg',
  icedCoffee: '/src/assets/images/menu_iced_coffee_1797753917835.jpg',
  artisanPizza: '/src/assets/images/menu_artisan_pizza_1797753919067.jpg',
  chocolateCake: '/src/assets/images/menu_chocolate_dessert_1797753919836.jpg',
} as const;

export interface BusinessContactConfig {
  phone: string | null;
  phonePlaceholder: string;
  email: string | null;
  emailPlaceholder: string;
  address: string | null;
  addressPlaceholder: string;
  hours: string | null;
  hoursPlaceholder: string;
  whatsappNumber: string | null; // Digits only with country code
  whatsappMessage: string;
  googleMapsEmbedUrl: string | null;
  googleMapsDirectionsUrl: string | null;
}

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'youtube' | 'linkedin';
  label: string;
  url: string | null;
}

export interface BusinessConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  heroHeadline: string;
  supportingHeadline: string;
  copyrightYear: number;
  demonstrationNotice: string;
  contact: BusinessContactConfig;
  social: SocialLinkItem[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'DOSTRO CAFE',
  shortName: 'DOSTRO',
  tagline: 'Friends • Food • Forever',
  heroHeadline: 'More Than Coffee.\nA World of Experiences.',
  supportingHeadline: 'Great Food. Good Vibes. Better Together.',
  copyrightYear: 2026,
  demonstrationNotice:
    'Menu selections, photography, and location cards currently show illustrative preview content until verified outlet details are configured.',
  contact: {
    phone: '+91 8817118863',
    phonePlaceholder: '+91 8817118863',
    email: 'dostrocafe@gmail.com',
    emailPlaceholder: 'dostrocafe@gmail.com',
    address: null,
    addressPlaceholder: '[Verified Business Address]',
    hours: null,
    hoursPlaceholder: '[Confirmed Operating Hours]',
    whatsappNumber: '918817118863',
    whatsappMessage:
      'Hello DOSTRO CAFE! I would like to know more about your café, menu and services.',
    googleMapsEmbedUrl: null,
    googleMapsDirectionsUrl: null,
  },
  social: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/dostrocafe/' },
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
    { id: 'linkedin', label: 'LinkedIn', url: null },
  ],
};

export function getWhatsAppHref(customMessage?: string): string | null {
  const digits = BUSINESS_CONFIG.contact.whatsappNumber?.replace(/\D/g, '') ?? '';
  if (digits.length < 8) return null;
  const text = customMessage ?? BUSINESS_CONFIG.contact.whatsappMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function getTelHref(phoneOverride?: string | null): string | null {
  const raw = phoneOverride ?? BUSINESS_CONFIG.contact.phone;
  if (!raw) return null;
  const cleaned = raw.replace(/[^\d+]/g, '');
  if (cleaned.replace(/\D/g, '').length < 7) return null;
  return `tel:${cleaned}`;
}

export function isSafeHttpUrl(url: string | null): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
