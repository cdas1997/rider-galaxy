/**
 * ─────────────────────────────────────────────────────────────
 *  RIDER GALAXY — SHOP SETTINGS
 *  Edit ONLY this file to update contact details shown on the
 *  website. Phone number must include country code, digits only.
 * ─────────────────────────────────────────────────────────────
 */
export const shopConfig = {
  name: 'Rider Galaxy',
  tagline: 'Riding Gears & Bike Accessories',
  description:
    'Riding gears & all bike modification accessories available here — helmets, fog lights, mirrors, lever guards, phone holders, key rings and more.',
  established: 'Est. 1st January 2025',

  /** WhatsApp / phone number — country code + number, digits only */
  whatsappNumber: '917003464675',
  /** How the number is displayed on the site */
  phoneDisplay: '+91 70034 64675',

  email: 'tarunchakraborty7437@gmail.com',

  address: '1/1, M.B. Road, Mahajati Nagar, Bidhan Market, Birati, Kolkata – 700051',

  openingHours: '9:00 AM – 10:00 PM · Closed on Monday',
} as const;

/** Google Maps directions link built from the address. */
export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${shopConfig.name}, ${shopConfig.address}`,
  )}`;
}
