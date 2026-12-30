import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { renderSocialCard } from "../../utils/social-card";
import {
  getSocialPreview,
  sitePreview,
  type SocialCard,
} from "../../utils/social-preview";

export const prerender = true;

// One file for each card a page uses: entries with an image of their own have
// no card. The extension is in the parameter, because Astro would put the
// trailing slash of this site after an extension in the name of this file.
export const getStaticPaths = (async () => {
  const entries = [
    ...(await getCollection("blog", ({ data }) => !data.draft)),
    ...(await getCollection("case-studies", ({ data }) => !data.draft)),
    ...(await getCollection("pages", ({ data }) => !data.draft)),
  ];
  return [sitePreview, ...entries.map(getSocialPreview)].flatMap(({ card }) =>
    card ? [{ params: { card: `${card.path}.png` }, props: { card } }] : [],
  );
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ card: SocialCard }> = async ({ props }) =>
  new Response(new Uint8Array(await renderSocialCard(props.card)), {
    headers: { "Content-Type": "image/png" },
  });
