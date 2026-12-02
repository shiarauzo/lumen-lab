import { getCollection, type CollectionEntry, type CollectionKey } from "astro:content";

export async function coleccion<K extends CollectionKey>(name: K): Promise<CollectionEntry<K>[]> {
  try {
    return await getCollection(name);
  } catch {
    return [];
  }
}
