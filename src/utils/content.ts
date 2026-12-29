type ContentEntryWithId = {
  id: string;
  slug?: string;
};

export function getEntrySlug(entry: ContentEntryWithId) {
  return entry.slug ?? entry.id.replace(/\.(md|mdx)$/i, "");
}

export const blogTagSlug = (tag: string) =>
  tag.toLowerCase().replaceAll(" ", "-");

export const blogTagHref = (tag: string) => `/blog/tags/${blogTagSlug(tag)}/`;

export const blogTagLinks = (tags: string[]) =>
  tags.map((tag) => ({ label: tag, href: blogTagHref(tag) }));
