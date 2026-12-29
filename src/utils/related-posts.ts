import { blogTagSlug } from "./content";

type Post = { id: string; data: { pubDate: Date; tags: string[] } };

const COUNT = 2;

/**
 * The two posts to read next, and the tag they share with this one.
 *
 * A tag counts only if two other posts have it. With several to choose from, the
 * winner is the one whose two newest posts have the most tags in common with
 * this post. A tie goes to the rarer tag, then to the one listed first. Without
 * such a tag, the newest posts fill the list and there is no tag.
 */
export function getRelatedPosts<T extends Post>(
  current: T,
  allPosts: T[],
): { tag?: string; posts: T[] } {
  const others = allPosts
    .filter((post) => post.id !== current.id)
    .sort(
      (a, b) =>
        b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
        a.id.localeCompare(b.id),
    );
  const slugs = (post: T) => new Set(post.data.tags.map(blogTagSlug));
  const own = slugs(current);
  const closeness = (post: T) =>
    [...slugs(post)].filter((slug) => own.has(slug)).length;

  const [best] = current.data.tags
    .map((tag) => {
      const matches = others.filter((post) =>
        slugs(post).has(blogTagSlug(tag)),
      );
      const posts = matches.slice(0, COUNT);
      return {
        tag,
        posts,
        total: matches.length,
        score: posts.reduce((sum, post) => sum + closeness(post), 0),
      };
    })
    .filter(({ posts }) => posts.length === COUNT)
    .sort((a, b) => b.score - a.score || a.total - b.total);
  if (best) return { tag: best.tag, posts: best.posts };

  const matches = others.filter((post) => closeness(post) > 0);
  return { posts: [...new Set([...matches, ...others])].slice(0, COUNT) };
}
