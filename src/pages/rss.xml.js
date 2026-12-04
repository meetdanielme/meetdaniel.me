import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getEntrySlug } from "../utils/content";

const escapeMarkup = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function getImageUrl(src, site) {
  if (!src) return undefined;
  try {
    const url = new URL(src, site);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return escapeMarkup(url.href);
    }
  } catch {
    // Don't let an invalid optional image prevent the feed from building.
  }
}

export async function GET(context) {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return rss({
    title: "Daniel Marcinkowski — Blog",
    description:
      "Writing by Daniel Marcinkowski about technology, productivity, marketing, university, and personal systems.",
    site: context.site,
    xmlns: { media: "http://search.yahoo.com/mrss/" },
    items: posts.map((post) => {
      const { title, description, pubDate, heroImage } = post.data;
      const image = getImageUrl(heroImage, context.site);
      return {
        title,
        // Media RSS supplies card thumbnails; HTML covers readers that only render summaries.
        description: image
          ? `<p><img src="${image}" alt=""></p>${description ? `<p>${escapeMarkup(description)}</p>` : ""}`
          : description,
        pubDate,
        link: `/blog/${getEntrySlug(post)}/`,
        ...(image && {
          customData: `<media:content url="${image}" medium="image" /><media:thumbnail url="${image}" />`,
        }),
      };
    }),
  });
}
