/**
 * Urban Plate — Site Configuration
 * =================================
 * Single source of truth for all contact details, social links, and
 * business information. Update values here and they will propagate
 * automatically throughout the entire website.
 */

// ── CONTACT DETAILS ────────────────────────────────────────────────────────

/** Phone number displayed to visitors (human-readable) */
export const PHONE_DISPLAY = '+91 89795 16455';

/** Phone number for tel: links — no spaces, with country code */
export const PHONE_TEL = '+918979516455';

/** WhatsApp number — digits only, with country code (no +) */
export const WHATSAPP_NUMBER = '918979516455';

/** Pre-filled WhatsApp message */
export const WHATSAPP_MESSAGE = 'Hello Urban Plate! I would like to make a reservation.';

/** Contact enquiry WhatsApp message */
export const WHATSAPP_ENQUIRY = 'Hello! I have a question about Urban Plate.';

// ── ADDRESS ────────────────────────────────────────────────────────────────

/** Short city + state (used in footer, map overlay, etc.) */
export const ADDRESS_SHORT = 'Aligarh, Uttar Pradesh, India';

/** Full address — each element is a line (use <br /> between) */
export const ADDRESS_LINES = ['Aligarh,', 'Uttar Pradesh, India'];

/** Google Maps search query for the "Open in Google Maps" link */
export const MAPS_QUERY = 'https://maps.google.com/?q=Aligarh,Uttar+Pradesh,India';

// ── EMAIL ──────────────────────────────────────────────────────────────────

export const EMAIL = 'hello@urbanplate.com';

// ── OPENING HOURS ──────────────────────────────────────────────────────────

export const HOURS = [
  { days: 'Mon – Thu', time: '12:00 PM – 10:30 PM' },
  { days: 'Fri – Sat', time: '12:00 PM – 11:30 PM' },
  { days: 'Sunday',    time: '11:00 AM – 10:00 PM' },
];

// ── SOCIAL LINKS ───────────────────────────────────────────────────────────

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  facebook:  'https://facebook.com',
  twitter:   'https://twitter.com',
  youtube:   'https://youtube.com',
};
