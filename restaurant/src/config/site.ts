/**
 * EVERYTHING ABOUT THE BUSINESS LIVES HERE.
 * Colours, fonts and spacing: src/styles/theme.css
 * Texts: src/i18n/*.json    Menu: src/content/dishes.json
 */
export type Locale = 'fr' | 'ar' | 'en';
/** 0 = Sunday ... 6 = Saturday */
export type Service = { id: 'lunch' | 'dinner'; days: number[]; open: string; close: string; lastBooking: string };

export const site = {
  /** Final address of the site, without a trailing slash. */
  url: 'https://tafarnout.example',
  /** '/' for a domain of its own, or '/restaurant' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. SET TO false WHEN THE CLIENT GOES LIVE. */
  noindex: true,

  name: { fr: 'Tafarnout', ar: 'تافرنوت', en: 'Tafarnout' },
  /** Optional logo file in src/assets (for example 'logo.svg'). null = the name is set in the display font. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],
  currency: 'MAD',
  priceRange: '80-240 MAD',

  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 5 24 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    email: 'bonjour@tafarnout.example',
  },

  address: {
    street: { fr: '14, rue du Four', ar: '14، زنقة الفران', en: '14 rue du Four' },
    district: { fr: 'Guéliz', ar: 'جليز', en: 'Guéliz' },
    city: { fr: 'Marrakech', ar: 'مراكش', en: 'Marrakech' },
    postalCode: '40000',
    country: 'MA',
  },
  map: { lat: 31.6346, lng: -8.0103 },

  /** Morocco has been on GMT all year since 20 September 2026. 'UTC' is right even on phones with outdated time-zone data. */
  timeZone: 'UTC',
  hours: [
    { id: 'lunch', days: [2, 3, 4, 5, 6, 0], open: '12:00', close: '15:30', lastBooking: '14:30' },
    { id: 'dinner', days: [2, 3, 4, 5, 6], open: '19:00', close: '23:30', lastBooking: '22:00' },
  ] as Service[],
  /** Exceptional closures, 'YYYY-MM-DD'. */
  closedDates: [] as string[],
  booking: { slotMinutes: 30, maxGuests: 12, maxDaysAhead: 60 },

  /** Leave a link empty ('') to hide it. */
  social: { instagram: 'https://www.instagram.com/', facebook: '', tiktok: '' },

  /** Switch parts of the site on or off. */
  sections: {
    ovenTimeline: true,
    menuExtract: true,
    tanjiaOrder: true,
    testimonials: true,
    team: true,
    gallery: true,
    map: true,
  },

  /** Small signature in the footer. Leave the name empty to remove it. */
  agency: { name: '', url: '' },
};
