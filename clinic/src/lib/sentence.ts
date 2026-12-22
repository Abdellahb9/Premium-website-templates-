/** Cuts "Je souhaite voir {who}, {when}, {moment}." into texts and named blanks. A blank keeps the punctuation that follows it. */
export type Blank = 'who' | 'when' | 'moment';
export const sentenceParts = (text: string) =>
  [...text.matchAll(/\{(who|when|moment)\}([^\s{]*)|[^{]+/g)].map((m) => ({ blank: m[1] as Blank | undefined, text: m[1] ? m[2]! : m[0] }));
