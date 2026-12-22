import MiniSearch from 'minisearch';

/** Makes "Rêve", "reve", "أحمر" and "احمر" the same word: no accents, no Arabic vowels, one form of alef. */
export const normalize = (text: string) =>
  text.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[’']/g, ' ');

export type Entry = { id: string; title: string; author: string; words: string; text: string };

/** Search that starts with the first letters and forgives a typing mistake. */
export function createSearch(entries: Entry[]) {
  const index = new MiniSearch<Entry>({
    fields: ['title', 'author', 'words', 'text'],
    // "الملح" is also found with "ملح"
    processTerm: (term) => (/^ال\S{3,}/.test(term) ? [term, term.slice(2)] : term),
    tokenize: (text) => normalize(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean),
    searchOptions: { boost: { title: 4, author: 3, words: 2 }, prefix: true, fuzzy: (term) => (term.length > 4 ? 0.2 : false), combineWith: 'AND', processTerm: (term) => term },
  });
  index.addAll(entries);
  return (query: string) => index.search(query).map((r) => r.id as string);
}
