import { getCollection } from "astro:content";
import { getPublishedCaseStudies } from "../utils/case-studies";
import { buildSearchIndex } from "../utils/search-index";

export async function GET() {
  const items = buildSearchIndex([
    {
      type: "Post",
      base: "/blog/",
      entries: await getCollection("blog", ({ data }) => !data.draft),
    },
    {
      type: "Page",
      base: "/",
      entries: await getCollection("pages", ({ data }) => !data.draft),
    },
    {
      type: "Case study",
      base: "/work/",
      entries: await getPublishedCaseStudies(),
    },
  ]);
  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
