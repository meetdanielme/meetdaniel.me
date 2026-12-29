import assert from "node:assert/strict";
import test from "node:test";
import { buildSearchIndex, searchItems, stripMarkdown } from "./search-index";

const entry = (id: string, title: string, description = "", extra = {}) => ({
  id,
  data: { title, description, tags: [] as string[], ...extra },
});
const index = buildSearchIndex([
  {
    type: "Post",
    base: "/blog/",
    entries: [
      entry("ten-years", "Ten years in marketing", "Written for LinkedIn"),
      entry("notes", "Apple Notes", "A *perfect* system"),
    ],
  },
  {
    type: "Page",
    base: "/",
    entries: [
      entry("work", "Work", "What I do", {
        searchTerms: ["CV", "Resume", "Portfolio", "LinkedIn"],
      }),
    ],
  },
  {
    type: "Case study",
    base: "/work/",
    entries: [
      entry("footfall.md", "Footfall", "A café planning app", {
        tags: ["University"],
      }),
    ],
  },
]);
const urls = (query: string) => searchItems(index, query).map(({ url }) => url);

test("labels case studies and links to them", () => {
  assert.deepEqual(searchItems(index, "footfall"), [
    {
      title: "Footfall",
      description: "A café planning app",
      tags: ["University"],
      type: "Case study",
      url: "/work/footfall/",
    },
  ]);
});

test("puts the Work page first for its hidden terms", () => {
  for (const query of ["cv", "resume", "Portfolio", " linkedin "])
    assert.equal(urls(query)[0], "/work/");
  assert.deepEqual(urls("linkedin"), ["/work/", "/blog/ten-years/"]);
});

test("ranks titles above tags and descriptions", () => {
  assert.deepEqual(urls("app"), ["/blog/notes/", "/work/footfall/"]);
  assert.deepEqual(urls("university"), ["/work/footfall/"]);
});

test("finds nothing for an empty or unknown query", () => {
  assert.deepEqual(urls("  "), []);
  assert.deepEqual(urls("zzz"), []);
});

test("strips Markdown and keeps ordinary punctuation", () => {
  assert.equal(
    stripMarkdown(
      "A *perfectly* **bold** [link](https://example.com/) to `code`, _too_",
    ),
    "A perfectly bold link to code, too",
  );
  assert.equal(
    stripMarkdown("snake_case_name, 2 * 3 * 4 and #1"),
    "snake_case_name, 2 * 3 * 4 and #1",
  );
});
