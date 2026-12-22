/** Numbers, usable both while building and in the browser. */
export type Forms = Record<string, string>;

/** "1 pièce", "3 pièces", with the Arabic dual and plurals. */
export const count = (n: number, forms: Forms, intl: string) =>
  (forms[new Intl.PluralRules(intl).select(n)] ?? forms.other!).replace('{n}', String(n));

/** 1250 → "1 250 MAD" */
export const price = (n: number, label: string, intl: string) => {
  // "fr-MA" and "ar-MA" would write 1.250, easily read as 1,25: use a space instead.
  const number = new Intl.NumberFormat(intl.startsWith('en') ? intl : 'fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);
  return `${number.replace(/\s/g, '\u00a0')}\u00a0${label}`;
};

/** Replaces {name} markers in a text. */
export const put = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
