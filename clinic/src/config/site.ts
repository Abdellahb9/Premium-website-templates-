/**
 * EVERYTHING ABOUT THE CLINIC LIVES HERE.
 * Colours, fonts and spacing: src/styles/theme.css
 * Texts: src/i18n/*.json    Doctors, specialties, questions: src/content/*.json
 */
export type Locale = 'fr' | 'ar' | 'en';
/** 0 = Sunday ... 6 = Saturday */
export type Hours = { days: number[]; open: string; close: string };

export const site = {
  /** Final address of the site, without a trailing slash. */
  url: 'https://clinique-rihab.example',
  /** '/' for a domain of its own, or '/clinic' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. SET TO false WHEN THE CLIENT GOES LIVE. */
  noindex: true,

  name: { fr: 'Clinique Rihab', ar: 'مصحة رحاب', en: 'Clinique Rihab' },
  /** Optional logo file in src/assets (for example 'logo.svg'), readable on the petrol colour. null = the name is written. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],
  currency: 'MAD',

  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 5 22 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    email: 'accueil@clinique-rihab.example',
  },

  /** CHECK THESE NUMBERS WITH THE CLIENT. The first one is shown on every page. */
  emergency: {
    numbers: [
      { number: '141', label: { fr: 'SAMU', ar: 'المساعدة الطبية المستعجلة', en: 'SAMU medical emergency' } },
      { number: '15', label: { fr: 'Protection civile', ar: 'الوقاية المدنية', en: 'Civil protection' } },
    ],
    /** Does the clinic itself receive emergencies day and night? */
    open247: true,
  },

  address: {
    street: { fr: '27, rue des Orangers', ar: '27، زنقة البرتقال', en: '27 rue des Orangers' },
    district: { fr: 'Maârif', ar: 'المعاريف', en: 'Maârif' },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء', en: 'Casablanca' },
    postalCode: '20330',
    country: 'MA',
  },
  map: { lat: 33.5786, lng: -7.6366 },

  /** Morocco has been on GMT all year since 20 September 2026. 'UTC' is right even on phones with outdated time-zone data. */
  timeZone: 'UTC',
  /** Reception. The days of each doctor are in src/content/doctors.json */
  hours: [
    { days: [1, 2, 3, 4, 5], open: '08:00', close: '19:00' },
    { days: [6], open: '08:00', close: '13:00' },
  ] as Hours[],
  consultations: { am: { start: '08:30', end: '12:30' }, pm: { start: '14:30', end: '18:30' } },
  /** Public holidays and exceptional closures, 'YYYY-MM-DD'. */
  closedDates: [] as string[],

  /** Leave a link empty ('') to hide it. */
  social: { facebook: '', instagram: '', linkedin: 'https://www.linkedin.com/' },

  /** Switch parts of the site on or off. */
  sections: { today: true, visit: true, faq: true, map: true },

  /** Small signature in the footer. Leave the name empty to remove it. */
  agency: { name: '', url: '' },
};
