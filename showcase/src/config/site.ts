/**
 * EVERYTHING ABOUT THE AGENCY LIVES HERE.
 * Colours and fonts: src/styles/theme.css    Texts: src/i18n/*.json    The sites shown: src/content/sites.json
 */
export type Locale = 'fr' | 'ar' | 'en';

export const site = {
  /** PLACEHOLDER. Final address of the showcase, without a trailing slash. */
  url: 'https://votre-agence.example',
  /** '/' for a domain of its own, or '/modeles' inside a subfolder. */
  base: '/',
  /** true = hidden from search engines. Set to false once the details below are real. */
  noindex: true,

  /** PLACEHOLDER */
  name: { fr: '[Nom de votre agence]', ar: '[اسم وكالتك]', en: '[Your agency name]' },
  /** Optional logo file in src/assets (for example 'logo.svg'), on a light grey background. null = the name is written. */
  logo: null as string | null,

  /** The first language is the default and has no prefix in the address. Remove one to switch it off. */
  locales: ['fr', 'ar', 'en'] as Locale[],

  /** PLACEHOLDERS */
  contact: {
    /** International format, digits only, e.g. '212600000000'. null = WhatsApp opens and the visitor picks the contact. */
    whatsapp: null as string | null,
    /** e.g. '+212 6 00 00 00 00'. null = a visible placeholder without a call link. */
    phone: null as string | null,
    /** null = a visible placeholder. */
    email: null as string | null,
    /** Your main website, e.g. 'https://www.example.com'. null = not shown. */
    website: null as string | null,
  },
  /** Leave a link empty ('') to hide it. */
  social: { instagram: '', facebook: '', linkedin: '' },

  /**
   * Where each demo is online, with a slash at the end. '/restaurant/' = a folder beside the showcase,
   * which is what `node tools/collection.mjs` prepares. A full address works too: 'https://restaurant.example.com/'.
   */
  demos: {
    restaurant: '/restaurant/',
    clinic: '/clinic/',
    bookshop: '/bookshop/',
    'auto-parts': '/auto-parts/',
    'construction-equipment': '/construction-equipment/',
  } as Record<string, string>,
};
