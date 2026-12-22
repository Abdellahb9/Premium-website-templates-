import MiniSearch from 'minisearch';

/** Makes "Démarrage", "demarrage", "أمامي" and "امامي" the same word: no accents, no Arabic vowels, one form of alef. */
export const normalize = (text: string) =>
  text.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[’']/g, ' ');
/** "TS 2801-24", "ts.2801.24" and "ts280124" are the same reference. */
export const bare = (reference: string) => reference.toUpperCase().replace(/[^A-Z0-9]/g, '');

export type Entry = { id: string; refs: string[]; name: string; words: string };

/** References first, then words: first letters are enough and a typing mistake is forgiven. */
export function createSearch(entries: Entry[]) {
  const index = new MiniSearch<Entry>({
    fields: ['name', 'words'],
    // "الفرامل" is also found with "فرامل"
    processTerm: (term) => (/^ال\S{3,}/.test(term) ? [term, term.slice(2)] : term),
    tokenize: (text) => normalize(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean),
    searchOptions: { boost: { name: 4 }, prefix: true, fuzzy: (term) => (term.length > 4 && !/\d/.test(term) ? 0.2 : false), combineWith: 'AND', processTerm: (term) => term },
  });
  index.addAll(entries);
  const references = entries.map((e) => ({ id: e.id, refs: e.refs.map(bare), name: bare(e.name) }));
  return (query: string) => {
    const q = bare(query);
    if (q.length >= 3 && /\d/.test(q)) {
      // The name last: "5w30" finds "5W-30".
      const rank = (refs: string[], name: string) => (refs.includes(q) ? 0 : refs.some((r) => r.startsWith(q)) ? 1 : refs.some((r) => r.includes(q)) ? 2 : name.includes(q) ? 3 : 9);
      const found = references.map((e) => ({ id: e.id, rank: rank(e.refs, e.name) })).filter((e) => e.rank < 9).sort((a, b) => a.rank - b.rank);
      if (found.length) return found.map((e) => e.id);
    }
    return index.search(query).map((r) => r.id as string);
  };
}
