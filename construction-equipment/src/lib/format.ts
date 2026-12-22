/** Numbers and texts, usable both while building and in the browser. */
export type Forms = Record<string, string>;

/** "1 machine", "3 machines", with the Arabic dual and plurals. */
export const count = (n: number, forms: Forms, intl: string) =>
  (forms[n === 0 && forms.zero ? 'zero' : new Intl.PluralRules(intl).select(n)] ?? forms.other!).replace('{n}', String(n));

/** 1250.5 → "1 250,5" */
export const number = (n: number, intl: string) =>
  // "fr-MA" and "ar-MA" would write 1.250, easily read as 1,25: use a space instead.
  new Intl.NumberFormat(intl.startsWith('en') ? intl : 'fr-FR', { maximumFractionDigits: 2 }).format(n).replace(/\s/g, '\u00a0');
export const withUnit = (n: number, unit: string, intl: string) => (unit ? `${number(n, intl)}\u00a0${unit}` : number(n, intl));

/** Replaces {name} markers in a text. */
export const put = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

/** Which range of the capacity filter a value falls in: 0 for below the first limit, and so on. */
export const bandOf = (value: number, limits: number[]) => limits.filter((limit) => value >= limit).length;
