import { icons } from "./icons.mjs";

// Markdown content writes icons as Remix Icon classes. They are drawn with the
// site's own set here, so the content does not need to change.
const names = {
  "ri-mail-line": "envelope-simple",
  "ri-download-line": "download-simple",
  "ri-external-link-line": "arrow-square-out",
  "ri-play-circle-line": "play-circle",
  "ri-github-line": "github-logo",
  "ri-slideshow-line": "presentation",
  "ri-linkedin-box-line": "linkedin-logo",
};
const pattern = /<i class="(ri-[a-z0-9-]+)" aria-hidden="true">\s*<\/i>/g;

const replaceIcons = (html) =>
  html.replace(pattern, (match, className) =>
    names[className]
      ? `<svg class="icon" viewBox="0 0 256 256" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="${icons[names[className]]}"></path></svg>`
      : match,
  );

const walk = (node) => {
  if (node.type === "raw") node.value = replaceIcons(node.value);
  node.children?.forEach(walk);
};

export default function rehypeIcons() {
  return walk;
}
