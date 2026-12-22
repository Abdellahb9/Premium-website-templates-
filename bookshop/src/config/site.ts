/**
 * EVERYTHING ABOUT THE SHOP LIVES HERE.
 * Colours, fonts and spacing: src/styles/theme.css
 * Texts: src/i18n/*.json    Books, supplies, school lists, events: src/content/*.json
 */
export type Locale = 'fr' | 'ar' | 'en';
/** 0 = Sunday ... 6 = Saturday. Add one line per opening: morning and afternoon are two lines. */
export type Hours = { days: number[]; open: string; close: string };

export const site = {
  /** Final address of the site, without a trailing slash. */
  url: 'https://lamargerouge.example',
  /** '/' for a domain of its own, or '/librairie' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. SET TO false WHEN THE CLIENT GOES LIVE. */
  noindex: true,

  name: { fr: 'La Marge rouge', ar: 'الهامش الأحمر', en: 'La Marge rouge' },
  /** Optional logo file in src/assets (for example 'logo.svg'). It sits on every section colour. null = the name is written. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],
  currency: { code: 'MAD', label: { fr: 'MAD', ar: 'درهم', en: 'MAD' } },

  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 5 37 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    email: 'bonjour@lamargerouge.example',
  },

  address: {
    street: { fr: '18, rue des Jacarandas', ar: '18، زنقة الجاكرندا', en: '18 rue des Jacarandas' },
    district: { fr: 'Agdal', ar: 'أكدال', en: 'Agdal' },
    city: { fr: 'Rabat', ar: 'الرباط', en: 'Rabat' },
    postalCode: '10090',
    country: 'MA',
  },
  map: { lat: 33.9969, lng: -6.8478 },

  /** Morocco has been on GMT all year since 20 September 2026. 'UTC' is right even on phones with outdated time-zone data. */
  timeZone: 'UTC',
  hours: [
    { days: [1], open: '14:30', close: '19:30' },
    { days: [2, 3, 4, 5, 6], open: '09:30', close: '19:30' },
    { days: [0], open: '10:00', close: '13:00' },
  ] as Hours[],
  /** Public holidays and exceptional closures, 'YYYY-MM-DD'. They are not offered as collection days. */
  closedDates: ['2027-01-01'] as string[],

  /** Choices of the price filter: "up to ...". */
  priceSteps: [50, 100, 150],
  /** How long a reserved item is kept, in days. */
  holdDays: 5,

  /** Leave a link empty ('') to hide it. */
  social: { instagram: 'https://www.instagram.com/', facebook: '', tiktok: '' },

  /** Switch parts of the site on or off. */
  sections: { picks: true, genres: true, schoolLists: true, events: true, order: true, map: true },

  /** Small signature in the footer. Leave the name empty to remove it. */
  agency: { name: '', url: '' },
};
