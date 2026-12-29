import { getImageMetadata } from "./image-metadata.ts";

// Smaller WebP versions of the images in public/, made by
// sized-images-integration.ts: /images/a.jpg at 800px is
// /images/sized/800/a.jpg.webp. The originals stay in `src`, for the lightbox, social
// previews and old browsers.
export const IMAGE_WIDTHS = {
  hero: [480, 800, 1200, 1640],
  thumb: [320, 480, 640, 960],
  avatar: [144, 216],
};
export type ImageKind = keyof typeof IMAGE_WIDTHS;

export const imageSizes = {
  // The main column: its padding on phones, the sidebar from 900px
  hero: "(min-width: 1200px) 820px, (min-width: 900px) calc(100vw - 356px), calc(100vw - 40px)",
  // 660px of text at most
  prose:
    "(min-width: 1020px) 660px, (min-width: 900px) calc(100vw - 356px), (min-width: 700px) 660px, calc(100vw - 40px)",
  // Two fifths of the main column from 640px
  thumb:
    "(min-width: 1200px) 320px, (min-width: 900px) calc(40vw - 156px), (min-width: 640px) calc(40vw - 30px), calc(100vw - 40px)",
  avatar: "72px",
};

const canResize = (src?: string): src is string =>
  !!src && /^\/images\/[^?#]+\.(jpe?g|png|webp)$/i.test(src);

/** The widths worth making: none wider than the original. */
const getSizedWidths = (src: string | undefined, kind: ImageKind) => {
  if (!canResize(src)) return [];
  const original = getImageMetadata(src)?.width;
  if (!original) return [];
  const widths = IMAGE_WIDTHS[kind].map((width) => Math.min(width, original));
  return [...new Set(widths)];
};

export const getSrcset = (src: string | undefined, kind: ImageKind) =>
  getSizedWidths(src, kind)
    .map((width) =>
      // A WebP original is already its own largest version
      width === getImageMetadata(src)?.width && src!.endsWith(".webp")
        ? `${src} ${width}w`
        : `${src!.replace("/images/", `/images/sized/${width}/`)}.webp ${width}w`,
    )
    .join(", ") || undefined;
