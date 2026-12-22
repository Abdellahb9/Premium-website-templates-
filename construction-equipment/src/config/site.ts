/**
 * EVERYTHING ABOUT THE COMPANY LIVES HERE.
 * Colours, fonts and spacing: src/styles/theme.css
 * Texts: src/i18n/*.json    Machines, families, jobs, projects: src/content/*.json
 */
export type Locale = 'fr' | 'ar' | 'en';
/** 0 = Sunday ... 6 = Saturday. Add one line per opening: morning and afternoon are two lines. */
export type Hours = { days: number[]; open: string; close: string };

export const site = {
  /** Final address of the site, without a trailing slash. */
  url: 'https://jbel-materiel.example',
  /** '/' for a domain of its own, or '/engins' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. SET TO false WHEN THE CLIENT GOES LIVE. */
  noindex: true,

  name: { fr: 'Jbel Matériel', ar: 'جبل للمعدات', en: 'Jbel Matériel' },
  /** Optional logo file in src/assets (for example 'logo.svg'), on a black background. null = the name is written. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],
  /** Prices are shown without tax. */
  currency: { code: 'MAD', label: { fr: 'MAD', ar: 'درهم', en: 'MAD' } },

  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 5 39 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    email: 'parc@jbel-materiel.example',
  },

  address: {
    street: { fr: 'Lot 118, zone industrielle Gzenaya', ar: 'القطعة 118، المنطقة الصناعية اكزناية', en: 'Lot 118, Gzenaya industrial zone' },
    district: { fr: 'Route de Rabat', ar: 'طريق الرباط', en: 'Route de Rabat' },
    city: { fr: 'Tanger', ar: 'طنجة', en: 'Tangier' },
    postalCode: '90000',
    country: 'MA',
  },
  map: { lat: 35.7072, lng: -5.9106 },

  hours: [
    { days: [1, 2, 3, 4, 5], open: '07:00', close: '18:00' },
    { days: [6], open: '07:00', close: '13:00' },
  ] as Hours[],

  /** Leave a link empty ('') to hide it. */
  social: { facebook: '', instagram: '', linkedin: 'https://www.linkedin.com/' },

  /** Switch parts of the site on or off. "prices" hides every price; "compare" removes the comparison. */
  sections: { jobs: true, rentalOrSale: true, projects: true, prices: true, compare: true, map: true },

  /** Small signature in the footer. Leave the name empty to remove it. */
  agency: { name: '', url: '' },
};
