import { BRAND_ASSETS } from '../config/business';

export interface CafeLocation {
  id: string;
  name: string;
  cityLabel: string;
  address: string | null;
  addressPlaceholder: string;
  hours: string | null;
  hoursPlaceholder: string;
  phone: string | null;
  phonePlaceholder: string;
  image: string;
  imageAlt: string;
  googleMapsUrl: string | null;
  isPlaceholder: boolean;
}

/**
 * Configure verified DOSTRO CAFE branch locations here.
 * Do not publish unverified branch addresses as confirmed outlets.
 */
export const CAFE_LOCATIONS: CafeLocation[] = [
  {
    id: 'flagship-placeholder',
    name: 'DOSTRO CAFE — Flagship Location',
    cityLabel: 'Branch Address Pending Verification',
    address: null,
    addressPlaceholder: '[Verified Branch Street Address, City]',
    hours: null,
    hoursPlaceholder: '[Confirmed Opening Hours]',
    phone: '+91 8817118863',
    phonePlaceholder: '+91 8817118863',
    image: BRAND_ASSETS.interiorLounge,
    imageAlt: 'DOSTRO CAFE inviting emerald and gold lounge interior preview',
    googleMapsUrl: null,
    isPlaceholder: true,
  },
];
