import { BRAND_ASSETS } from '../config/business';

export type GalleryCategory =
  | 'All'
  | 'Café Interior'
  | 'Coffee'
  | 'Food'
  | 'Desserts'
  | 'Beverages'
  | 'Ambience'
  | 'Hospitality';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Café Interior',
  'Coffee',
  'Food',
  'Desserts',
  'Beverages',
  'Ambience',
  'Hospitality',
];

export interface GalleryImage {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  imagePosition?: string;
  alt: string;
  span?: 'wide' | 'normal';
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gal-interior',
    title: 'Warm Emerald Lounge',
    category: 'Café Interior',
    image: BRAND_ASSETS.interiorLounge,
    imagePosition: 'object-center',
    alt: 'Upscale emerald velvet banquette seating, oak arches, and glowing brass pendant lamps',
    span: 'wide',
  },
  {
    id: 'gal-coffee',
    title: 'Crafted Cappuccino & Pastry',
    category: 'Coffee',
    image: BRAND_ASSETS.heroCafe,
    imagePosition: 'object-[64%_86%]',
    alt: 'Cappuccino with rosette latte art served beside a golden flaky croissant',
    span: 'normal',
  },
  {
    id: 'gal-iced',
    title: 'Layered Cold Coffee',
    category: 'Beverages',
    image: BRAND_ASSETS.icedCoffee,
    imagePosition: 'object-center',
    alt: 'Chilled cold coffee swirled with cream in a ribbed crystal glass over clear ice',
    span: 'normal',
  },
  {
    id: 'gal-food',
    title: 'Wood-Fired Artisan Pizza',
    category: 'Food',
    image: BRAND_ASSETS.artisanPizza,
    imagePosition: 'object-center',
    alt: 'Freshly baked Margherita pizza with melted mozzarella and basil on walnut wood',
    span: 'normal',
  },
  {
    id: 'gal-dessert',
    title: 'Dark Chocolate Truffle Slice',
    category: 'Desserts',
    image: BRAND_ASSETS.chocolateCake,
    imagePosition: 'object-center',
    alt: 'Layered dark chocolate ganache cake slice beside a brushed gold dessert fork',
    span: 'normal',
  },
  {
    id: 'gal-ambience',
    title: 'Golden Evening Atmosphere',
    category: 'Ambience',
    image: BRAND_ASSETS.heroCafe,
    imagePosition: 'object-[36%_40%]',
    alt: 'Warm Edison pendant lighting and friends gathered inside the emerald cafe lounge',
    span: 'wide',
  },
  {
    id: 'gal-hospitality',
    title: 'Espresso Bar & Service',
    category: 'Hospitality',
    image: BRAND_ASSETS.interiorLounge,
    imagePosition: 'object-[70%_42%]',
    alt: 'Softly lit espresso bar counter with warm brass shelving inside the cafe',
    span: 'wide',
  },
  {
    id: 'gal-croissant',
    title: 'Morning Bakehouse Pairing',
    category: 'Coffee',
    image: BRAND_ASSETS.heroCafe,
    imagePosition: 'object-[82%_82%]',
    alt: 'Golden flaky butter croissant served next to freshly brewed coffee',
    span: 'normal',
  },
  {
    id: 'gal-banquette',
    title: 'Quiet Corner Seating',
    category: 'Café Interior',
    image: BRAND_ASSETS.interiorLounge,
    imagePosition: 'object-[20%_68%]',
    alt: 'Curved emerald velvet booth seating paired with marble tables and table lamps',
    span: 'normal',
  },
];
