import { getCollection, type CollectionKey } from 'astro:content';

/** A collection in the order of its JSON file. */
export async function getList<C extends CollectionKey>(name: C) {
  return (await getCollection(name)).sort((a, b) => a.data.order - b.data.order);
}
