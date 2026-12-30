import assert from "node:assert/strict";
import test from "node:test";
import { getSocialPreview, imagePreview, sitePreview } from "./social-preview";

type Entry = Parameters<typeof getSocialPreview>[0];

const entry = (
  collection: Entry["collection"],
  data: Partial<Entry["data"]> = {},
): Entry => ({
  collection,
  id: "example",
  data: {
    title: "A title",
    pubDate: new Date("2026-08-13"),
    tags: ["Tech", "ADHD", "Fitness", "Travel"],
    ...data,
  },
});

test("an image in the front matter comes before a card", () => {
  const preview = (data: Partial<Entry["data"]>) =>
    getSocialPreview(entry("pages", data));
  const heroImage = "/images/hero.jpg";

  assert.equal(
    preview({ socialImage: "/images/social.jpg", heroImage }).src,
    "/images/social.jpg",
  );
  assert.equal(preview({ heroImage }).src, heroImage);
  assert.equal(preview({ heroImage }).card, undefined);
});

test("an image in the text or an empty heroImage does not replace the card", () => {
  for (const collection of ["blog", "case-studies", "pages"] as const) {
    const { src } = getSocialPreview(entry(collection));
    const withPhoto = {
      ...entry(collection),
      body: "![A photo](/images/body.jpg)",
    };
    assert.match(src, /^\/og\//);
    assert.equal(getSocialPreview(withPhoto).src, src);
    assert.equal(getSocialPreview(entry(collection, { heroImage: "" })).src, src);
  }
});

test("an entry without an image gets a card with its title", () => {
  const post = getSocialPreview(entry("blog"));
  assert.match(post.src, /^\/og\/blog\/example\.png\?v=[0-9a-f]{8}$/);
  assert.equal(post.alt, "A title");
  assert.deepEqual(post.card, {
    path: "blog/example",
    title: "A title",
    date: "13 August 2026",
    tags: ["Tech", "ADHD", "Fitness"],
  });
  assert.deepEqual(getSocialPreview(entry("case-studies")).card, {
    path: "work/example",
    title: "A title",
    tags: ["Tech", "ADHD", "Fitness"],
  });
  assert.deepEqual(getSocialPreview(entry("pages")).card, {
    path: "pages/example",
    title: "A title",
  });
});

test("the address changes only when the card does", () => {
  const { src } = getSocialPreview(entry("blog"));
  assert.equal(getSocialPreview(entry("blog")).src, src);
  for (const change of [
    { title: "Another title" },
    { pubDate: new Date("2026-08-14") },
    { tags: ["Tech"] },
  ])
    assert.notEqual(getSocialPreview(entry("blog", change)).src, src);
});

test("anything else gets the universal card", () => {
  assert.equal(imagePreview(undefined), sitePreview);
  assert.equal(sitePreview.alt, "Meet, Daniel (me)");
  assert.match(sitePreview.src, /^\/og\/site\.png\?v=[0-9a-f]{8}$/);
});
