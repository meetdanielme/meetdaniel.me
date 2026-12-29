import assert from "node:assert/strict";
import test from "node:test";
import { getRelatedPosts } from "./related-posts";

const post = (id: string, day: number, ...tags: string[]) => ({
  id,
  data: { pubDate: new Date(Date.UTC(2026, 0, day)), tags },
});
const ids = (posts: { id: string }[]) => posts.map(({ id }) => id);

test("takes the two newest posts with the tag, never the post itself", () => {
  const current = post("current", 9, "Running");
  const result = getRelatedPosts(current, [
    post("old", 1, "Running"),
    current,
    post("newest", 5, "Running"),
    post("newer", 4, "Running"),
    post("other", 8, "Coffee"),
  ]);
  assert.equal(result.tag, "Running");
  assert.deepEqual(ids(result.posts), ["newest", "newer"]);
});

test("prefers the tag whose posts share the most tags", () => {
  const current = post("current", 9, "Apple", "Running", "Watch");
  const result = getRelatedPosts(current, [
    current,
    post("a", 8, "Apple"),
    post("b", 7, "Apple"),
    post("c", 2, "Running", "Watch"),
    post("d", 1, "Running", "Watch", "Apple"),
  ]);
  assert.equal(result.tag, "Running");
  assert.deepEqual(ids(result.posts), ["c", "d"]);
});

test("breaks a tie with the rarer tag, then the first one listed", () => {
  const others = [
    post("a", 4, "Apple"),
    post("b", 3, "Apple"),
    post("c", 2, "Apple"),
    post("d", 6, "Coffee"),
    post("e", 5, "Coffee"),
    post("f", 8, "Focus"),
    post("g", 7, "Focus"),
  ];
  const tag = (...tags: string[]) =>
    getRelatedPosts(post("current", 9, ...tags), others).tag;
  assert.equal(tag("Apple", "Coffee"), "Coffee");
  assert.equal(tag("Coffee", "Focus"), "Coffee");
  assert.equal(tag("Focus", "Coffee"), "Focus");
});

test("fills with the newest posts when no tag has two matches", () => {
  const current = post("current", 9, "Coffee");
  const others = [
    post("match", 1, "coffee"),
    post("newest", 8, "Apple"),
    post("newer", 7, "Apple"),
  ];
  assert.deepEqual(getRelatedPosts(current, [current, ...others]), {
    posts: [others[0], others[1]],
  });
  const untagged = post("untagged", 9);
  assert.deepEqual(ids(getRelatedPosts(untagged, others).posts), [
    "newest",
    "newer",
  ]);
});

test("copes with an empty blog", () => {
  const current = post("current", 9, "Coffee");
  assert.deepEqual(getRelatedPosts(current, [current]), { posts: [] });
});
