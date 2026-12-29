import { getEntrySlug } from "./content";

export type SearchItem = {
  title: string;
  description?: string;
  tags?: string[];
  /** Words to be found by that are not shown, from `searchTerms`. */
  terms?: string[];
  type: string;
  url: string;
};

type Entry = {
  id: string;
  data: {
    title: string;
    description: string;
    tags: string[];
    searchTerms?: string[];
  };
};

/** Descriptions are Markdown, and search results show plain text. */
export const stripMarkdown = (text: string) =>
  text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*{1,3}|~~)(?=\S)(.+?)(?<=\S)\1/g, "$2")
    .replace(/(?<!\w)(_{1,3})(?=\S)(.+?)(?<=\S)\1(?!\w)/g, "$2");

export const buildSearchIndex = (
  sources: { type: string; base: string; entries: Entry[] }[],
): SearchItem[] =>
  sources.flatMap(({ type, base, entries }) =>
    entries.map((entry) => ({
      title: entry.data.title,
      description: stripMarkdown(entry.data.description),
      tags: entry.data.tags,
      ...(entry.data.searchTerms?.length && { terms: entry.data.searchTerms }),
      url: `${base}${getEntrySlug(entry)}/`,
      type,
    })),
  );

/**
 * Matches in order of how directly they answer the query: an exact hidden term,
 * the title, a tag or term, then the description. Otherwise the index order stays.
 */
export const searchItems = (index: SearchItem[], input: string) => {
  const query = input.trim().toLowerCase();
  if (!query) return [];
  const has = (value = "") => value.toLowerCase().includes(query);
  const rank = ({ title, description, tags = [], terms = [] }: SearchItem) => {
    if (terms.some((term) => term.toLowerCase() === query)) return 0;
    if (has(title)) return 1;
    if ([...tags, ...terms].some(has)) return 2;
    return has(description) ? 3 : undefined;
  };
  return index
    .map((item) => ({ item, rank: rank(item) }))
    .filter((match) => match.rank !== undefined)
    .sort((a, b) => a.rank! - b.rank!)
    .map(({ item }) => item);
};
