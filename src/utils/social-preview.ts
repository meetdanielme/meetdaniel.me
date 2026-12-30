import { createHash } from "node:crypto";
import { formatDate } from "./dates";

/** What a generated card says. `path` is its address without the extension. */
export type SocialCard = {
  path: string;
  title: string;
  date?: string;
  tags?: string[];
  /** The universal card: "meetdaniel.me" instead of the name and the arrow. */
  site?: boolean;
};

export type SocialPreview = { src: string; alt: string; card?: SocialCard };

type Entry = {
  collection: "blog" | "case-studies" | "pages";
  id: string;
  data: {
    title: string;
    pubDate: Date;
    tags: string[];
    heroImage?: string;
    socialImage?: string;
  };
};

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;

// Raise this when the look of the cards in social-card.ts changes.
const DESIGN_VERSION = 1;

// LinkedIn and others keep a preview for as long as its address stays the same,
// so the address carries a short hash of what the card says.
const cardPreview = (card: SocialCard): SocialPreview => {
  const hash = createHash("sha256")
    .update(JSON.stringify([DESIGN_VERSION, card]))
    .digest("hex")
    .slice(0, 8);
  return { src: `/og/${card.path}.png?v=${hash}`, alt: card.title, card };
};

/** For the homepage, the lists, and everything else without its own preview. */
export const sitePreview = cardPreview({
  path: "site",
  title: "Meet, Daniel (me)",
  site: true,
});

export const imagePreview = (src: string | undefined): SocialPreview =>
  src ? { src, alt: "Daniel Marcinkowski" } : sitePreview;

/**
 * The image an entry sets in its front matter, or a card with its title. An image
 * in the text does not count, unlike in `getFeaturedImage()`.
 */
export const getSocialPreview = (entry: Entry): SocialPreview => {
  const { title, pubDate, tags, socialImage, heroImage } = entry.data;
  const image = socialImage || heroImage;
  if (image) return imagePreview(image);

  const slug = entry.id.replace(/\.(md|mdx)$/i, "");
  // Tags are the labels MetaLine shows, and pages show neither tags nor a date.
  if (entry.collection === "blog")
    return cardPreview({
      path: `blog/${slug}`,
      title,
      date: formatDate(pubDate),
      tags: tags.slice(0, 3),
    });
  if (entry.collection === "case-studies")
    return cardPreview({ path: `work/${slug}`, title, tags: tags.slice(0, 3) });
  return cardPreview({ path: `pages/${slug}`, title });
};
