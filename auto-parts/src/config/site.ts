/**
 * EVERYTHING ABOUT THE SHOP LIVES HERE.
 * Colours, fonts and spacing: src/styles/theme.css
 * Texts: src/i18n/*.json    Parts, vehicles, brands, delivery: src/content/*.json
 */
export type Locale = 'fr' | 'ar' | 'en';
/** 0 = Sunday ... 6 = Saturday. Add one line per opening: morning and afternoon are two lines. */
export type Hours = { days: number[]; open: string; close: string };

export const site = {
  /** Final address of the site, without a trailing slash. */
  url: 'https://rotule.example',
  /** '/' for a domain of its own, or '/pieces' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. SET TO false WHEN THE CLIENT GOES LIVE. */
  noindex: true,

  name: { fr: 'Rotule', ar: 'روتيل', en: 'Rotule' },
  /** Optional logo file in src/assets (for example 'logo.svg'), on a white background. null = the name is written. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],
  currency: { code: 'MAD', label: { fr: 'MAD', ar: 'درهم', en: 'MAD' } },

  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 5 22 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    email: 'comptoir@rotule.example',
  },

  address: {
    street: { fr: '64, rue des Ajusteurs', ar: '64، زنقة الضباطين', en: '64 rue des Ajusteurs' },
    district: { fr: 'Derb Omar', ar: 'درب عمر', en: 'Derb Omar' },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء', en: 'Casablanca' },
    postalCode: '20110',
    country: 'MA',
  },
  map: { lat: 33.5903, lng: -7.6039 },

  hours: [
    { days: [1, 2, 3, 4, 5], open: '08:30', close: '18:30' },
    { days: [6], open: '08:30', close: '14:00' },
  ] as Hours[],

  /** Leave a link empty ('') to hide it. */
  social: { facebook: 'https://www.facebook.com/', instagram: '', tiktok: '' },

  /** Switch parts of the site on or off. */
  sections: { explodedCar: true, popular: true, carDocument: true, brands: true, delivery: true, garages: true, map: true },

  /** Small signature in the footer. Leave the name empty to remove it. */
  agency: { name: '', url: '' },
};
